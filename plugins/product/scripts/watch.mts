// requirements.md 의 `완료: true` 를 보고 설계 세션을 띄우는 확인 프로그램.
// launchd 가 10초마다 `tick` 을 실행한다. 쓰는 법은 references/watch.md 에 있다.
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

type Entry = {
  file: string
  cwd: string
  state: 'waiting' | 'running' | 'failed'
  launchedAt?: number
  job?: string
  warned?: boolean
  misses?: number
}

const LABEL = process.env.PRODUCT_WATCH_LABEL ?? 'com.dorage.product-watch'
const ROOT = process.env.PRODUCT_WATCH_DIR ?? join(homedir(), '.product-watch')
const ENTRIES = join(ROOT, 'entries')
const SCRIPT = join(ROOT, 'watch.mts')
const PLIST = join(homedir(), 'Library/LaunchAgents', `${LABEL}.plist`)
const INTERVAL_SECONDS = 10
const SETTLE_MS = 5_000 // 저장 직후에는 아직 고치는 중일 수 있다
const DESIGN_SETTLE_MS = Number(process.env.PRODUCT_WATCH_DESIGN_SETTLE_MS ?? 30_000) // 다 쓰고 윤문을 시작하기까지의 틈
const SLOW_MS = 60 * 60_000
const MAX_MISSES = 6 // 편집기가 저장하며 파일을 잠깐 지울 수 있다

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/
const DONE_LINE = /^(완료[ \t]*:[ \t]*)(["']?)true\2[ \t]*$/im

export function isDone(text: string): boolean {
  const block = text.normalize('NFC').match(FRONTMATTER)
  return block !== null && DONE_LINE.test(block[1])
}

export function markNotDone(text: string): string {
  return text.normalize('NFC').replace(FRONTMATTER, (block) => block.replace(DONE_LINE, '$1false'))
}

/** 「필요한 결정」 절에서 제목 옆 `->` 뒤가 빈 결정의 ID */
export function unanswered(text: string): string[] {
  const ids: string[] = []
  let inSection = false
  let inCode = false
  for (const line of text.normalize('NFC').split(/\r?\n/)) {
    if (/^\s*```/.test(line)) inCode = !inCode
    if (inCode) continue
    if (/^## /.test(line)) inSection = /^## 필요한 결정\s*$/.test(line)
    if (!inSection) continue
    const title = line.match(/^[\s#-]*\*\*([A-H]\d+)\..*?\*\*(.*)$/)
    if (title && title[2].replace(/^\s*(->|→)/, '').trim() === '') ids.push(title[1])
  }
  return ids
}

const isWriting = (text: string) => /^\s*\(작성 중\)\s*$/m.test(text)

function notify(title: string, message: string) {
  console.log(`${new Date().toISOString()} ${title}: ${message}`)
  if (process.env.PRODUCT_WATCH_QUIET) return
  spawnSync('osascript', [
    '-e', 'on run argv',
    '-e', 'display notification (item 2 of argv) with title (item 1 of argv)',
    '-e', 'end run', title, message,
  ], { timeout: 10_000 })
}

const entryPath = (file: string) =>
  join(ENTRIES, `${createHash('sha256').update(file).digest('hex').slice(0, 16)}.json`)
const save = (entry: Entry) => writeFileSync(entryPath(entry.file), JSON.stringify(entry, null, 2))
const remove = (entry: Entry) => rmSync(entryPath(entry.file), { force: true })

function entries(): Entry[] {
  if (!existsSync(ENTRIES)) return []
  return readdirSync(ENTRIES).filter((name) => name.endsWith('.json')).flatMap((name) => {
    try {
      return [JSON.parse(readFileSync(join(ENTRIES, name), 'utf8')) as Entry]
    } catch (error) {
      console.error(`${name}: ${error}`)
      return []
    }
  })
}

function launch(entry: Entry, name: string) {
  const suffix = /^[A-Za-z0-9_-]+$/.test(name) ? `-${name.replaceAll('_', '-')}` : ''
  const prompt = `@${entry.file} 마스터가 이 요구사항 문서에 답을 적고 완료로 표시했다. ` +
    'product:draft 스킬을 불러 「자동 진행」 절대로 끝까지 진행해라.'
  // 띄우는 도중 꺼져도 세션이 두 번 뜨지 않게 먼저 적는다
  save({ ...entry, state: 'running', launchedAt: Date.now(), job: undefined, warned: false })
  const result = spawnSync('claude', ['--bg', '--name', `design${suffix}`, prompt], {
    cwd: entry.cwd, encoding: 'utf8', timeout: 120_000,
  })
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`.replace(/\x1b\[[0-9;]*m/g, '')
  const job = output.match(/backgrounded\s*·\s*(\S+)/)?.[1]
  if (!job) {
    save({ ...entry, state: 'failed' })
    const reason = output.trim().split('\n').at(-1) || String(result.error ?? '이유를 알 수 없음')
    notify(name, `설계 세션을 띄우지 못했습니다: ${reason}`)
    return
  }
  save({ ...entry, state: 'running', launchedAt: Date.now(), job, warned: false })
  notify(name, `설계를 시작했습니다. 보기: claude attach ${job}`)
}

/** 윤문 중에는 원본 사본(.design.md.before)이 있고, 윤문이 끝나면 옮겨지거나 지워진다 */
function isDesignReady(design: string, launchedAt: number): boolean {
  if (!existsSync(design) || existsSync(join(dirname(design), '.design.md.before'))) return false
  const changedAt = statSync(design).mtimeMs
  return changedAt > launchedAt && Date.now() - changedAt > DESIGN_SETTLE_MS && !isWriting(readFileSync(design, 'utf8'))
}

function check(entry: Entry) {
  const name = basename(dirname(entry.file))
  if (!existsSync(entry.file)) {
    const misses = (entry.misses ?? 0) + 1
    if (misses < MAX_MISSES) return save({ ...entry, misses })
    remove(entry)
    return notify(name, '요구사항 문서가 없어져 지켜보기를 멈췄습니다')
  }
  if (entry.misses) save(Object.assign(entry, { misses: 0 }))

  if (Date.now() - statSync(entry.file).mtimeMs < SETTLE_MS) return
  const text = readFileSync(entry.file, 'utf8')
  const done = isDone(text)

  if (entry.state === 'failed') {
    if (!done) save({ ...entry, state: 'waiting' })
    return
  }

  if (entry.state === 'running') {
    if (!done) {
      save({ ...entry, state: 'waiting' })
      return notify(name, '답할 결정이 더 있습니다. 문서에 답을 적고 완료를 다시 true 로 바꿔 주세요')
    }
    const design = join(dirname(entry.file), 'design.md')
    const launchedAt = entry.launchedAt ?? 0
    if (isDesignReady(design, launchedAt)) {
      remove(entry)
      return notify(name, 'design.md 가 나왔습니다')
    }
    if (!entry.warned && Date.now() - launchedAt > SLOW_MS) {
      save({ ...entry, warned: true })
      notify(name, `1시간째 design.md 가 없습니다. 확인: claude attach ${entry.job ?? ''}`)
    }
    return
  }

  if (!done) return
  const missing = unanswered(text)
  if (missing.length > 0 || isWriting(text)) {
    writeFileSync(entry.file, markNotDone(text))
    return notify(name, missing.length > 0
      ? `답이 빠졌습니다: ${missing.join(', ')}. 완료를 false 로 되돌렸습니다`
      : '아직 쓰고 있는 문서입니다. 완료를 false 로 되돌렸습니다')
  }
  launch(entry, name)
}

function tick() {
  for (const entry of entries()) {
    try {
      check(entry)
    } catch (error) {
      console.error(`${entry.file}: ${error}`)
    }
  }
}

const escapeXml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const domain = () => `gui/${process.getuid!()}`

function install() {
  if (process.platform !== 'darwin') return console.log('UNSUPPORTED macOS 에서만 쓸 수 있습니다')
  const [major, minor] = process.versions.node.split('.').map(Number)
  if (major < 22 || (major === 22 && minor < 18)) {
    return console.log(`UNSUPPORTED Node.js 22.18 이상이 필요합니다 (지금 ${process.versions.node})`)
  }
  mkdirSync(ENTRIES, { recursive: true })
  mkdirSync(dirname(PLIST), { recursive: true })
  copyFileSync(fileURLToPath(import.meta.url), SCRIPT)
  const env: Record<string, string> = {
    PATH: process.env.PATH ?? '', PRODUCT_WATCH_DIR: ROOT, PRODUCT_WATCH_LABEL: LABEL,
  }
  writeFileSync(PLIST, `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>${escapeXml(LABEL)}</string>
  <key>ProgramArguments</key><array>
    <string>/usr/bin/env</string><string>node</string><string>${escapeXml(SCRIPT)}</string><string>tick</string>
  </array>
  <key>EnvironmentVariables</key><dict>
${Object.entries(env).map(([key, value]) => `    <key>${key}</key><string>${escapeXml(value)}</string>`).join('\n')}
  </dict>
  <key>StartInterval</key><integer>${INTERVAL_SECONDS}</integer>
  <key>RunAtLoad</key><true/>
  <key>AbandonProcessGroup</key><true/>
  <key>StandardOutPath</key><string>${escapeXml(join(ROOT, 'watch.log'))}</string>
  <key>StandardErrorPath</key><string>${escapeXml(join(ROOT, 'watch.log'))}</string>
</dict></plist>
`)
  spawnSync('launchctl', ['bootout', `${domain()}/${LABEL}`])
  const result = spawnSync('launchctl', ['bootstrap', domain(), PLIST], { encoding: 'utf8' })
  if (result.status !== 0) {
    rmSync(PLIST, { force: true })
    console.log(`FAILED ${result.stderr.trim()}`)
    process.exitCode = 1
    return
  }
  console.log(`INSTALLED ${ROOT}`)
}

function uninstall() {
  spawnSync('launchctl', ['bootout', `${domain()}/${LABEL}`])
  rmSync(PLIST, { force: true })
  console.log(`UNINSTALLED 지켜보던 목록과 기록은 ${ROOT} 에 남아 있습니다`)
}

function add(file: string | undefined, cwd: string | undefined) {
  if (!existsSync(PLIST)) return console.log('NOT_INSTALLED')
  if (!file || !existsSync(file)) {
    console.log(`NO_FILE ${file ?? ''}`)
    process.exitCode = 1
    return
  }
  const own = fileURLToPath(import.meta.url)
  if (own !== SCRIPT && (!existsSync(SCRIPT) || !readFileSync(own).equals(readFileSync(SCRIPT)))) copyFileSync(own, SCRIPT)
  mkdirSync(ENTRIES, { recursive: true })
  const path = realpathSync(file)
  if (entries().some((entry) => entry.file === path)) return console.log(`ALREADY ${path}`)
  save({ file: path, cwd: realpathSync(cwd ?? process.cwd()), state: 'waiting' })
  console.log(`ADDED ${path}`)
}

function status() {
  console.log(existsSync(PLIST) ? 'INSTALLED' : 'NOT_INSTALLED')
  for (const entry of entries()) console.log(`${entry.state} ${entry.job ?? '-'} ${entry.file}`)
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const [command, ...args] = process.argv.slice(2)
  if (command === 'tick') tick()
  else if (command === 'install') install()
  else if (command === 'uninstall') uninstall()
  else if (command === 'add') add(args[0], args[1])
  else if (command === 'status') status()
  else {
    console.error('쓰는 법: node watch.mts install | uninstall | status | add {requirements.md} {작업 폴더} | tick')
    process.exitCode = 1
  }
}
