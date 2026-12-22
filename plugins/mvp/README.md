# mvp

MVP 를 빨리 만들 때 쓰는 스펙 스킬 묶음이다. product 플러그인의 스킬을 불러 쓰므로 product 플러그인이 함께 설치되어 있어야 한다.

```
/plugin install product --marketplace dorage/product-skills
/plugin install mvp@product-skills
```

- `/mvp:draft {설명}` — `product:quick`(채팅 설명으로 시작)·`product:draft`(넘겨받은 문서로 시작)와 같은 포맷의 `requirements.md` 를 쓴다. 핵심 기능의 불변식에 걸린 결정만 묻고, 나머지 결정은 추천안으로 정해 둔다. 추천안으로 정한 결정은 "A3. b" 처럼 답하면 뒤집힌다

## 원칙 문서

스킬이 따르는 원칙은 `principles/` 에 원칙 하나가 문서 하나로 있다. 목록은 [PRINCIPLE.md](PRINCIPLE.md) 에 있다.

## 고친 뒤 반영하기

- `.claude-plugin/plugin.json` 의 `version` 을 올린다
    - 문장만 고쳤으면 셋째 자리 (0.1.0 → 0.1.1)
    - 스킬을 더하거나 빼거나 이름을 바꿨으면 둘째 자리 (0.1.1 → 0.2.0)
- `/plugin update mvp@product-skills` 를 실행하고 새 세션을 연다
