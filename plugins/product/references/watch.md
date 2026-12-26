# 자동 진행 (완료 표시로 설계 시작)

마스터가 `requirements.md` 에 답을 적고 맨 위 `완료` 를 `true` 로 바꾸면, 채팅 없이 새 세션이 답을 반영하고 `design.md` 를 쓴다. 지켜보는 일은 세션이 아니라 macOS 가 10초마다 실행하는 `scripts/watch.mts` 가 한다. 그래서 세션을 닫아도 이어지고, 기다리는 동안 LLM 을 쓰지 않는다.

## 명령

`{watch}` 는 `node "${CLAUDE_PLUGIN_ROOT}/scripts/watch.mts"` 다.

- `{watch} install`: 이 컴퓨터에 설치한다. `/product:setup` 이 사용자에게 물어본 뒤 실행한다
- `{watch} add '{requirements.md 절대경로}' '{세션을 띄울 폴더 절대경로}'`: 문서를 지켜볼 목록에 넣는다
- `{watch} status`: 설치 여부와 지켜보는 문서를 본다
- `{watch} uninstall`: 끈다. 문서는 건드리지 않는다

프로그램 사본, 목록, 기록(`watch.log`)은 `~/.product-watch/` 에 있다. 사본을 두는 이유는 플러그인 폴더의 경로가 버전마다 바뀌기 때문이다. 플러그인을 올리면 다음 `add` 가 사본을 새것으로 바꾼다.

## 완료 표시

- 문서 맨 앞에 아래 세 줄을 두고 빈 줄 하나 뒤에 제목을 쓴다

```markdown
---
완료: false
---
```

- **MUST NOT** LLM 이 `true` 로 바꾸기. `true` 는 마스터가 답을 다 적었다는 뜻이라, LLM 이 바꾸면 마스터가 보지 않은 문서로 설계가 시작된다
- `false` 로 되돌리는 것은 LLM 과 프로그램이 해도 된다

## 프로그램이 하는 일

- `완료: true` 이고 「필요한 결정」의 모든 결정 제목 옆 `->` 뒤에 답이 있으면 새 세션을 띄운다
- 답이 하나라도 비었으면 띄우지 않고 `false` 로 되돌린 뒤, 빠진 결정 ID 를 알림으로 보여 준다
- 띄운 세션이 `false` 로 되돌리면 새 결정이 생겼다고 알리고 다시 기다린다
- `design.md` 가 다 나오면 알리고 목록에서 뺀다
- 세션을 띄우지 못하면 이유를 알리고 멈춘다. `false` 로 저장한 뒤 20초 넘게 지나 `true` 로 바꾸면 다시 시도한다

## 안 될 때

- 언제든 이전 방식으로 돌아갈 수 있다: 채팅에 "A1. a" 로 답하고 `/product:design {폴더}` 를 부른다
- `Workspace not trusted`: 그 폴더에서 `claude` 를 한 번 열어 신뢰 질문에 답한다
- 띄운 세션은 `claude agents` 로 찾고 `claude attach {잡 id}` 로 본다
- macOS 가 아니거나 Node.js 가 22.18 보다 낮으면 설치되지 않는다
