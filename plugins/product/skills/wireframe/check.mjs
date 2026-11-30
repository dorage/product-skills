#!/usr/bin/env node
// wireframe.md 검사. 실행: node check.mjs {wireframe.md} [--cache {폴더}]
// - 코드 펜스 짝, pug-frame 블록마다 렌더(@pug-frame/render@0.1.0), 블록 안 프레임 식별자 겹침,
//   블록 바로 아래 「변동사항」, 말풍선(+/~/- 요소 이름) ⇄ 변동사항 「결정」 요소 이름을 본다.
// - 렌더 패키지는 --cache 폴더(기본: 임시 폴더/product-wireframe-render)에 한 번 설치하고 그 파일을 직접 불러온다.
//   ESM 은 스크립트 위치에서 패키지를 찾기 때문에, 어느 폴더에서 실행해도 되게 절대 경로로 부른다.
// 종료 코드: 0 통과, 1 오류 있음, 2 렌더 패키지를 준비하지 못함(나머지 검사 결과는 찍는다)
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

const PKG = "@pug-frame/render@0.1.0";
const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--cache");
const cacheArg = args.includes("--cache") ? args[args.indexOf("--cache") + 1] : null;
if (!file) {
  console.error("사용법: node check.mjs {wireframe.md} [--cache {폴더}]");
  process.exit(64);
}
const text = readFileSync(file, "utf8");
const lines = text.split("\n");
const errors = [];
const warnings = [];
const err = (line, msg) => errors.push(`${line}행: ${msg}`);
const warn = (line, msg) => warnings.push(`${line}행: ${msg}`);

// ---- 펜스 짝 ----
// 4개 이상 백틱 펜스 안의 3개 백틱 줄은 글자이므로 세지 않는다
const blocks = [];
{
  let open = null; // { ticks, lang, start, body: [] }
  lines.forEach((line, i) => {
    const m = /^(`{3,})\s*([\w-]*)\s*$/.exec(line);
    if (!open) {
      if (m) open = { ticks: m[1].length, lang: m[2], start: i + 1, body: [] };
      return;
    }
    if (m && m[1].length >= open.ticks && m[2] === "") {
      if (open.lang === "pug-frame") blocks.push({ start: open.start, end: i + 1, src: open.body.join("\n") });
      open = null;
      return;
    }
    open.body.push(line);
  });
  if (open) err(open.start, `닫히지 않은 코드 펜스 (${"`".repeat(open.ticks)}${open.lang})`);
}

// ---- 렌더 패키지 준비 ----
async function loadRender() {
  const dir = resolve(cacheArg ?? join(tmpdir(), "product-wireframe-render"));
  const entry = join(dir, "node_modules", "@pug-frame", "render", "dist", "index.js");
  if (!existsSync(entry)) {
    mkdirSync(dir, { recursive: true });
    if (!existsSync(join(dir, "package.json"))) writeFileSync(join(dir, "package.json"), '{"private":true}\n');
    try {
      execFileSync("npm", ["install", "--no-audit", "--no-fund", "--silent", "--prefix", dir, PKG], { stdio: "pipe" });
    } catch (e) {
      return { error: `${PKG} 설치 실패: ${String(e.stderr || "").trim().split("\n")[0] || String(e.message).split("\n")[0]}` };
    }
  }
  try {
    const mod = await import(pathToFileURL(entry).href);
    return { render: mod.render };
  } catch (e) {
    return { error: `${PKG} 불러오기 실패: ${e.message}` };
  }
}

// ---- 블록마다 ----
const sectionOf = (endLine) => {
  // 블록 뒤부터 다음 시나리오(### ) 또는 --- 또는 다음 pug-frame 블록 전까지
  const out = [];
  for (let i = endLine; i < lines.length; i++) {
    const l = lines[i];
    if (/^#{1,3} /.test(l) || /^---\s*$/.test(l) || /^`{3,}\s*pug-frame/.test(l)) break;
    out.push({ n: i + 1, l });
  }
  return out;
};

const { render, error: renderError } = await loadRender();
const results = [];

for (const b of blocks) {
  // 렌더
  let status = "skip";
  if (render) {
    try {
      render(b.src, { title: "check" });
      status = "ok";
    } catch (e) {
      status = "error";
      const msg = String(e.message).split("\n").filter(Boolean);
      const loc = /pug-frame:(\d+):(\d+)/.exec(msg[0] ?? "");
      const at = loc ? b.start + Number(loc[1]) : b.start;
      err(at, `렌더 오류: ${msg.slice(loc ? 1 : 0).slice(-1)[0] ?? msg[0]}`);
    }
  }

  // 프레임 식별자
  const frames = [];
  b.src.split("\n").forEach((l, k) => {
    const m = /^(mobile|tablet|desktop)(?:#([\w-]+))?/.exec(l);
    if (m) frames.push({ kind: m[1], id: m[2], line: b.start + k + 1 });
  });
  const seen = new Map();
  for (const f of frames) {
    if (!f.id) {
      err(f.line, `${f.kind} 프레임에 식별자가 없음`);
      continue;
    }
    if (seen.has(f.id)) err(f.line, `한 블록 안에서 프레임 식별자 ${f.id} 가 겹침 (${seen.get(f.id)}행)`);
    seen.set(f.id, f.line);
    if (!/^[a-z]-\d{2,}(-[a-z]+)*(-m)?$/.test(f.id)) warn(f.line, `프레임 식별자 ${f.id} 가 코드, 코드-m, 코드-꼬리, 코드-꼬리-m 모양이 아님`);
    if (f.kind === "mobile" && !f.id.endsWith("-m")) warn(f.line, `모바일 프레임 ${f.id} 가 -m 으로 끝나지 않음`);
    if (f.kind !== "mobile" && f.id.endsWith("-m")) warn(f.line, `${f.kind} 프레임 ${f.id} 가 -m 으로 끝남`);
  }
  if (frames.length && !frames.some((f) => f.kind === "mobile")) warn(b.start, "모바일 프레임이 없음");

  // 선택자 순서: 괄호 뒤에 .클래스
  b.src.split("\n").forEach((l, k) => {
    if (/^\s*[\w-]*(?:#[\w-]+)?(?:\.[\w-]+)*\([^)]*\)\.[A-Za-z]/.test(l)) warn(b.start + k + 1, "클래스가 속성 괄호 뒤에 있음 (렌더는 되지만 클래스가 글자로 남음)");
  });

  // 말풍선
  const tips = [];
  for (const m of b.src.matchAll(/p-tooltip=(?:'([^']*)'|"([^"]*)")/g)) tips.push((m[1] ?? m[2]).trim());
  const changeTips = [...new Set(tips.filter((t) => /^[+~-] /.test(t)))];
  for (const t of [...new Set(tips)].filter((t) => !/^[+~-] /.test(t))) warn(b.start, `+/~/- 로 시작하지 않는 말풍선: '${t}'`);

  // 변동사항
  const sec = sectionOf(b.end);
  const head = sec.find((s) => /^#####\s+변동사항\s*$/.test(s.l));
  if (!head) {
    err(b.end, "블록 바로 아래에 ##### 변동사항 이 없음");
  } else {
    const decisions = sec
      .filter((s) => s.n > head.n)
      .map((s) => /^\s+- `([+~-])` (.+)$/.exec(s.l))
      .filter(Boolean)
      .map((m) => ({ sign: m[1], rest: m[2] }));
    for (const t of changeTips) {
      const sign = t[0];
      const name = t.slice(2).trim();
      const hit = decisions.find((d) => d.sign === sign && d.rest.startsWith(name));
      if (!hit) err(b.start, `말풍선 '${t}' 와 같은 이름의 「결정」 줄(\`${sign}\` ${name}...)이 없음`);
    }
    for (const d of decisions) {
      if (!changeTips.some((t) => t[0] === d.sign && d.rest.startsWith(t.slice(2).trim())))
        warn(head.n, `「결정」 \`${d.sign}\` ${d.rest.slice(0, 20)}... 에 맞는 말풍선이 블록에 없음`);
    }
    for (const field of ["상태", "대상", "맥락", "결정"]) {
      if (!sec.some((s) => s.n > head.n && s.l.startsWith(`- **${field}**`))) err(head.n, `변동사항에 **${field}** 줄이 없음`);
    }
  }
  results.push({ start: b.start, frames: frames.map((f) => f.id).join(", "), status });
}

// ---- 출력 ----
for (const r of results) console.log(`${r.status.toUpperCase().padEnd(5)} ${r.start}행  ${r.frames}`);
console.log(`블록 ${results.length}개, 렌더 통과 ${results.filter((r) => r.status === "ok").length}개`);
for (const w of warnings) console.log(`경고 ${w}`);
for (const e of errors) console.log(`오류 ${e}`);
if (renderError) {
  console.log(`렌더 못 함: ${renderError}`);
  process.exit(errors.length ? 1 : 2);
}
console.log(errors.length ? `오류 ${errors.length}개` : "통과");
process.exit(errors.length ? 1 : 0);
