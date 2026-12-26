// watch.mts 가 언제 세션을 띄우고 언제 되돌리는지 테스트. claude 는 가짜로 바꿔 부른다
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { isDone, markNotDone, unanswered } from "./watch.mts";

const script = join(dirname(fileURLToPath(import.meta.url)), "watch.mts");
const doc = (done: boolean, answer: string) =>
  `---\n완료: ${done}\n---\n\n# 카페 기획 초안\n\n## 필요한 결정\n\n- **A1. 한도를 잔마다 세는가** -> ${answer}\n    - a. 잔마다\n\n## 도메인 언어\n\n**A2. 결정이 아닌 글**\n`;

function setup(text: string, claudeOutput = "backgrounded · abc123") {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "watch-")));
  const file = join(root, "261227_cafe", "requirements.md");
  const calls = join(root, "calls");
  mkdirSync(dirname(file));
  mkdirSync(join(root, "bin"));
  mkdirSync(join(root, "w", "entries"), { recursive: true });
  writeFileSync(join(root, "bin", "claude"), `#!/bin/sh\necho "$PWD|$*" >> '${calls}'\necho '${claudeOutput}'\n`);
  chmodSync(join(root, "bin", "claude"), 0o755);
  writeFileSync(join(root, "w", "entries", "x.json"), "깨진 파일");
  const write = (path: string, body: string) => {
    writeFileSync(path, body);
    const old = new Date(Date.now() - 10_000);
    utimesSync(path, old, old);
  };
  write(file, text);
  const entryFile = () => readdirSync(join(root, "w", "entries")).filter((n) => n !== "x.json");
  const env = { ...process.env, PATH: `${join(root, "bin")}:${process.env.PATH}`, PRODUCT_WATCH_DIR: join(root, "w"), PRODUCT_WATCH_QUIET: "1", PRODUCT_WATCH_DESIGN_SETTLE_MS: "0" };
  // tick 이 다시 쓰는 이름과 같아야 하므로 sha256 앞 16자리로 둔다
  const id = spawnSync("node", ["-e", "console.log(require('crypto').createHash('sha256').update(process.argv[1]).digest('hex').slice(0,16))", file], { encoding: "utf8" }).stdout.trim();
  writeFileSync(join(root, "w", "entries", `${id}.json`), JSON.stringify({ file, cwd: root, state: "waiting" }));
  return {
    root, file, write,
    tick: () => spawnSync("node", [script, "tick"], { env, encoding: "utf8" }).stdout,
    calls: () => (existsSync(calls) ? readFileSync(calls, "utf8").trim().split("\n") : []),
    entry: () => entryFile().map((n) => JSON.parse(readFileSync(join(root, "w", "entries", n), "utf8")))[0],
  };
}

test("완료는 맨 앞 frontmatter 에서만 읽는다", () => {
  assert.equal(isDone(doc(true, "a")), true);
  assert.equal(isDone("---\n완료: True\n---\n"), true);
  assert.equal(isDone(doc(true, "a").normalize("NFD")), true);
  assert.equal(isDone(doc(false, "a")), false);
  assert.equal(isDone("# 제목\n\n---\n완료: true\n---\n"), false);
});
test("완료를 되돌려도 나머지 글자는 그대로다", () => assert.equal(markNotDone(doc(true, "a")), doc(false, "a")));
test("빈 답과 화살표 없는 결정을 찾고 다른 절은 보지 않는다", () => {
  assert.deepEqual(unanswered(doc(true, "")), ["A1"]);
  assert.deepEqual(unanswered(doc(true, "a")), []);
  assert.deepEqual(unanswered("## 필요한 결정\n#### A 한도\n**B2. 무엇**\n```\n**C1. 예시** ->\n```\n"), ["B2"]);
});

test("완료가 false 면 띄우지 않는다", () => {
  const s = setup(doc(false, "a"));
  s.tick();
  assert.equal(s.calls().length, 0);
});
test("완료면 등록한 폴더에서 한 번만 띄우고, design.md 가 나오면 목록에서 뺀다", () => {
  const s = setup(doc(true, "a"));
  s.tick();
  s.tick();
  assert.equal(s.calls().length, 1);
  assert.match(s.calls()[0], new RegExp(`^${s.root}\\|--bg --name design-261227-cafe @${s.file} `));
  assert.equal(s.entry().job, "abc123");
  writeFileSync(join(dirname(s.file), "design.md"), "# 설계\n\n(작성 중)\n");
  s.tick();
  assert.equal(s.entry().state, "running");
  writeFileSync(join(dirname(s.file), "design.md"), "# 설계\n");
  const before = join(dirname(s.file), ".design.md.before");
  writeFileSync(before, "윤문 전 원문");
  s.tick();
  assert.equal(s.entry().state, "running");
  rmSync(before);
  assert.match(s.tick(), /design\.md 가 나왔습니다/);
  assert.equal(s.entry(), undefined);
});
test("답이 빠졌으면 띄우지 않고 완료를 되돌린다", () => {
  const s = setup(doc(true, ""));
  assert.match(s.tick(), /답이 빠졌습니다: A1/);
  assert.equal(s.calls().length, 0);
  assert.equal(readFileSync(s.file, "utf8"), doc(false, ""));
});
test("세션이 새 결정을 남기고 완료를 되돌리면 다시 기다렸다가 띄운다", () => {
  const s = setup(doc(true, "a"));
  s.tick();
  s.write(s.file, doc(false, ""));
  assert.match(s.tick(), /답할 결정이 더 있습니다/);
  s.write(s.file, doc(true, "b"));
  s.tick();
  assert.equal(s.calls().length, 2);
});
test("띄우지 못하면 알리고, 완료를 껐다 켤 때까지 다시 시도하지 않는다", () => {
  const s = setup(doc(true, "a"), "Workspace not trusted");
  assert.match(s.tick(), /띄우지 못했습니다: Workspace not trusted/);
  s.tick();
  assert.equal(s.calls().length, 1);
  s.write(s.file, doc(false, "a"));
  s.tick();
  s.write(s.file, doc(true, "a"));
  s.tick();
  assert.equal(s.calls().length, 2);
});
