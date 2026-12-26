---
name: setup
description: product 스킬이 문서를 모을 폴더(.product/)를 만들고 윤문 도구를 준비해요. 트리거 - `/product:setup`, "product 준비해줘", "product 셋업해줘". 다른 product 스킬이 product 폴더가 없다고 멈췄을 때도 써요.
---

# product:setup — product 폴더 셋업과 윤문 도구 준비

지금 폴더에 product 폴더(`.product/`)를 만든다. 문서를 쓰는 스킬은 이 폴더를 `references/spec-format.md` 「저장 위치」대로 찾는다.

`[[이름]]` 은 `${CLAUDE_PLUGIN_ROOT}/principles/{이름}.md` 를 가리킨다. 다른 폴더에서 같은 이름의 파일을 찾지 않는다.

셋업은 늘 `.product/` 를 만들고 설정 파일은 만들지 않는다. 다른 이름을 쓰려면 셋업 뒤에 폴더 이름을 바꾸고, 같은 위치의 `.product-settings` 에 `productDirName: {새 이름}` 한 줄을 적는다.

절은 아래 순서로 탄다.

- 「윤문 도구」: 늘 실행한다
- 「질문」: 지금 폴더를 살펴보고 필요한 것만 묻는다
- 「셋업 실행」: 고른 셋업의 명령을 실행한다
- 「자동 진행」: 이미 셋업한 폴더여도 실행한다
- 「답하기」: 결과를 알린다

## 윤문 도구

[[polish-tool]] 를 읽고 「설치」의 명령을 그대로 실행한다. 어떤 도구인지와 설치 명령은 그 문서에만 있다.

## 질문

### 지금 폴더 살펴보기

`${CLAUDE_PLUGIN_ROOT}/references/spec-format.md` 「product 폴더 찾기」의 명령을 지금 폴더에서 실행하고, 이어서 아래를 실행한다.

```bash
echo "here: $(pwd -P)"
top=$(git rev-parse --show-toplevel 2>/dev/null)
echo "git.top: ${top:-none}"
if git rev-parse --verify -q HEAD >/dev/null 2>&1; then echo "git.hasCommits: true"; else echo "git.hasCommits: false"; fi
```

`git.top` 이 `none` 이면 리포 밖이고, `here` 와 같으면 리포 맨 위다.

### 묻는 순서

아래를 위에서부터 보고, 해당하는 것만 `AskUserQuestion` 으로 묻는다. 한 번에 물을 수 있는 것은 한 번에 묻는다. 결과로 이미 답이 정해진 것은 묻지 않는다.

- `productDir` 가 `here` 바로 아래 폴더: 묻지 않는다. 셋업하지 않고 「답하기」로 간다 (이미 셋업함)
- `BAD_SETTINGS`: 묻지 않는다. 셋업하지 않고 「답하기」로 간다. 새로 만들면 문서가 두 폴더로 갈릴 수 있기 때문이다
- `productDir` 가 위쪽 폴더의 것: 그 경로를 보여 주고 "그래도 여기에 셋업할까요" 를 묻는다. 아니오면 셋업하지 않고 끝낸다
- 셋업 방식: 리포지토리 외부 셋업과 리포지토리 내부 셋업 중 하나를 고르게 한다. 옵션마다 아래 「셋업 방식 옵션」의 문장을 그대로 보여 준다
- 외부 셋업을 골랐을 때
    - 다른 리포의 하위 폴더(`git.top` 이 있고 `here` 와 다름): 더 묻지 않는다. 외부 셋업을 할 수 없다. 리포 밖 폴더에서 다시 부르라고 답하고 끝낸다
    - `git.hasCommits` 가 true: "이 리포(`git.top`)를 product 루트로 써도 될까요" 를 묻는다. 개발 리포라면 submodule 이 관리자에게 보인다는 것을 함께 적는다. 아니오면 셋업하지 않고 끝낸다
    - 리포 주소: 고를 것이 아니라서 `AskUserQuestion` 대신 채팅으로 "repos/ 아래에 더할 리포 주소를 한 줄에 하나씩 보내 주세요" 라고 묻는다. 하나 이상 받는다
- 내부 셋업을 골랐을 때
    - `git.top` 이 `none`: 더 묻지 않는다. 리포 밖이라 내부 셋업을 할 수 없다. 외부 셋업을 권하고 끝낸다
    - `git.top` 이 `here` 와 다름: 리포 맨 위(`git.top`)와 지금 폴더 중 어디에 `.product/` 를 만들지 묻는다. 고른 곳에 이미 `.product/` 나 `.product-settings` 가 있으면 셋업하지 않고 이미 셋업했다고 답한다

### 셋업 방식 옵션

옵션 설명에 아래 따옴표 안 문장을 따옴표째 그대로 보여 준다. 줄이거나 바꿔 쓰지 않는다.

- 리포지토리 외부 셋업
    - 하는 일: 지금 폴더를 product 루트로 삼고, 리포 주소들을 받아 `repos/` 아래 submodule 로 더한다
    - 언제: "혼자 product를 사용하거나, 여러 리포지토리에 걸쳐서 사용하기 위한 방법이다." "이 방식을 이용하면, 실제 개발 리포지토리를 보는 관리자들은 product의 사용여부를 알 수 없다."
    - 단점: "다만, product의 도메인 정보가 빠르게 낡을 수 있다는 단점이 있다."
- 리포지토리 내부 셋업
    - 하는 일: 이 리포 안에 `.product/` 를 만들고, 지금 브랜치에 `.product/.gitignore` 한 파일만 담은 커밋 1개를 만든다
    - 언제: "모든 관리자가 product를 사용하기로 합의하고, 리포지토리에 .product를 업로드하는 것을 허용한 경우에 사용하는 방식이다."
    - 단점: "다만, product 수정사항이 리포지토리 커밋 히스토리에 섞인다는 단점이 있다."

## 셋업 실행

고른 셋업의 명령을 그대로 실행한다. `{…}` 자리만 채우고, 값은 작은따옴표로 감싼다.

`.product/.gitignore` 는 윤문 작업 파일을 커밋에서 빼고, 빈 `.product/` 가 커밋에 남아 새 체크아웃에서도 찾아지게 한다.

### 외부 셋업

지금 폴더에서 실행한다. 커밋은 하지 않는다.

```bash
if git rev-parse --git-dir >/dev/null 2>&1 || git init -q; then
  for url in '{주소1}' '{주소2}'; do
    name=$(basename "${url%/}" .git)
    if err=$(git submodule add -q -- "$url" "repos/$name" 2>&1); then echo "added: $name"
    else echo "skipped: $url ($(printf '%s\n' "$err" | sed '/^[[:space:]]*$/d' | tail -n 1))"; fi
  done
  mkdir -p .product && printf '_humanize/\n_workspace/\n.*.before\n' > .product/.gitignore && echo "DONE $(pwd -P)/.product"
else
  echo "FAILED git init"
fi
```

`added:` 가 하나도 없으면 `repos/` 가 비어 내부 셋업으로 보인다. 「답하기」에서 리포를 더하라고 알린다.

### 내부 셋업

`{만들 곳}` 은 리포 맨 위 또는 지금 폴더의 절대 경로다.

```bash
cd '{만들 곳}' && mkdir -p .product && printf '_humanize/\n_workspace/\n.*.before\n' > .product/.gitignore &&
if err=$({ git add -- .product/.gitignore && git commit -q -m 'chore:product 폴더 추가' -- .product/.gitignore; } 2>&1); then
  echo "DONE $(pwd -P)/.product $(git rev-parse --short=7 HEAD)"
else
  echo "COMMIT_FAILED $(pwd -P)/.product"; printf '%s\n' "$err" | sed '/^[[:space:]]*$/d' | tail -n 1
fi
```

- **MUST NOT** 훅이나 서명을 건너뛰는 옵션(`--no-verify` 등) 사용. 리포 규칙을 어긴 커밋이 남는다
- **MUST NOT** push. 다른 사람에게 보이는 일은 사용자가 정한다

## 자동 진행

요구사항 문서를 `완료: true` 로 바꾸면 설계까지 이어지게 하는 프로그램이다. 하는 일은 `${CLAUDE_PLUGIN_ROOT}/references/watch.md` 에 있다.

- `node "${CLAUDE_PLUGIN_ROOT}/scripts/watch.mts" status` 를 실행한다. 첫 줄이 `INSTALLED` 거나 macOS 가 아니면 묻지 않고 넘어간다
- `NOT_INSTALLED` 면 `AskUserQuestion` 으로 설치할지 묻는다. "10초마다 도는 작은 프로그램을 이 컴퓨터에 설치합니다. 요구사항 문서를 완료로 바꾸면 새 Claude 세션이 자동으로 떠서 사용량을 씁니다." 를 그대로 보여 준다
- 설치한다고 답했을 때만 같은 파일을 `install` 로 실행한다

## 답하기

「윤문 도구」 결과를 맨 끝에 붙인다. 아래 「윤문 도구 결과」를 따른다.

### 셋업 결과

- 이미 셋업함: 한 줄로 답한다. 예: `이미 셋업했습니다: 리포지토리 내부 셋업, ~/work/shop/.product/`. 셋업 방식은 `mode` 다. 윤문 도구가 `TOOL_EXISTS` 이고 자동 진행을 새로 설치하지 않았으면 이 한 줄만 답한다
- 외부 셋업 `DONE`
    - 첫 줄: 셋업 방식과 product 폴더 경로. 예: `리포지토리 외부 셋업을 마쳤습니다: ~/work/cafe/.product/`
    - 더한 리포(`added`)를 한 줄로. 건너뛴 리포(`skipped`)는 주소와 이유, 다시 칠 명령 `git submodule add {주소} repos/{이름}` 을 한 줄씩
    - 직접 칠 커밋 명령: `git add .product/.gitignore && git commit -m 'chore:product 폴더 추가'`. 더한 리포는 이미 커밋할 목록에 올라 있어 함께 커밋된다
    - 더한 리포마다 `앞으로 개발은 repos/{이름}/ 에서 한다` 한 줄
- 내부 셋업 `DONE`: 첫 줄에 셋업 방식과 product 폴더 경로, 다음 줄에 커밋 7자리와 직접 칠 `git push`
- `COMMIT_FAILED`: 이유 한 줄, `.product/` 는 남아 있다는 한 줄, 직접 칠 커밋 명령 `git add .product/.gitignore && git commit -m 'chore:product 폴더 추가' -- .product/.gitignore`
- `BAD_SETTINGS {파일} {값}`: "`{파일}` 의 `productDirName` 은 폴더 이름 하나만 쓸 수 있습니다" 와 지금 값을 한 줄로
- `FAILED` 또는 「질문」에서 끝냈을 때: 무엇 때문에 멈췄는지 한 줄

### 자동 진행 결과

- `INSTALLED`: "자동 진행을 켰습니다" 와 끄는 명령(`watch.mts` 의 실제 경로를 채운 `uninstall`)을 한 줄로
- `UNSUPPORTED`·`FAILED`: 이유 한 줄. 셋업은 그대로 쓸 수 있고, 설계는 `/product:design` 으로 직접 시작한다

### 윤문 도구 결과

[[polish-tool]] 「설치」가 결과 값(`TOOL_EXISTS`·`TOOL_INSTALLED`·`TOOL_FAILED`)마다 정한 대로 답한다. `TOOL_FAILED` 여도 셋업은 그대로 쓸 수 있고, 윤문만 건너뛴다.
