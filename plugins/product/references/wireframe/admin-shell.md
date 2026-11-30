# 어드민 화면 틀 예시 (pug-frame)

왼쪽 사이드바가 있는 웹 어드민을 pug-frame 으로 그릴 때 다시 쓰는 화면 틀과 조각 모음이다. 한 서비스에서 실제로 쓴 틀을 예시 값으로 바꿔 옮겼다. 메뉴 이름, 아이콘, 예시 값은 그 서비스의 것이니, 그리는 앱의 기준 문서(`{product 폴더}/wireframes/{앱}.md`)나 코드에 맞게 바꿔 쓴다.

- 문법은 `references/wireframe/pug-frame.md` 를 따른다
- 화면 코드, 프레임 식별자, 말풍선, 변동사항은 `references/wireframe.md` 를 따른다. 이 문서의 `<screen-id>` 자리에는 그 규칙의 프레임 식별자(`a-37`, `a-37-m`, `a-37-edit`)가 들어간다
- 쓰는 예는 `references/wireframe/example/wireframe.md` 에 있다

## 그리기 전에

- 기존 화면을 바꾸는 시나리오면 기준 문서의 그 화면 프레임부터 옮긴다. 기준 문서에 없으면 앱 코드에서 실제 화면을 읽어 헤더, 탭, 카드, 표, 필터 배치를 옮긴 뒤 바뀌는 곳만 얹는다. 짐작으로 그리지 않는다
    - 출발점: 앱의 라우팅 파일, 메뉴 정의 파일, 회원 유형별로 메뉴를 고르는 곳
- 새 화면이면 아래 틀로 새로 그린다
- 시나리오 하나가 코드블록 하나다. 그 안에 데스크톱 프레임과 모바일 프레임을 빈 줄로 나눠 나란히 둔다. 코드블록마다 캔버스가 따로라 두 모습이 한 화면에서 비교된다
- 다른 블록으로 옮겨 가는 `p-focus` 는 쓰지 않는다. 블록마다 캔버스가 따로라 다른 블록의 프레임으로 갈 수 없다. 프레임은 혼자 읽히게 그린다
- 바뀐 요소는 `.active` 와 `p-tooltip` 으로 표시한다. 말풍선 글자 규칙은 `references/wireframe.md` 「말풍선과 변동사항」에 있다

## 데스크톱 셸 (desktop, 1440×900)

좌측 사이드바(`nav.w-60`) + 우측 `main` 구조. 최상위는 항상 `.flex.h-full`.

```pug-frame
desktop#<screen-id>
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2          // 로고
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1              // 메뉴 (아래 변형 참고)
                    div.flex.items-center.gap-2.active(p-icon='<icon>') <현재메뉴>
                    div.flex.items-center.gap-2(p-icon='<icon>') <메뉴>
            section.flex.items-center.gap-2              // 하단 사용자
                circle(p-icon='user')
                .flex.flex-col
                    div <상호>
                    div.text-small <email>
                span(p-icon='chevrons-up-down')
        main.flex.flex-col.gap-4
            header ...                                   // 페이지 헤더
            section ...                                  // 컨텐츠
```

- 사이드바 하나에 `.active` 는 하나다. 바뀐 메뉴가 있으면 그 메뉴에, 없으면 지금 페이지의 메뉴에 붙인다 (`references/wireframe.md` 「말풍선」).
- `main`은 `flex.flex-col.gap-4` 기본. 가로 분할이 필요하면(목록+시트 등) `main.flex.flex-row.gap-4`.

### 사이드바 메뉴 변형 (역할별 NAV)

| 역할 | 메뉴 (아이콘) |
|---|---|
| **오더 고객사** (기존 메뉴) | 대시보드(`layout-dashboard`) · 주문하기(`shopping-cart`) · 주문관리(`clipboard-list`) · RFID 추적(`radio`) · 카페 관리(`coffee`) · 매출 · 정산(`receipt`) · 임직원 관리(`users`) · 사내카페 관리(`store`) |
| **선결제 고객사** | 대시보드(`layout-dashboard`) · 선결제 충전(`wallet`) · 선결제 내역(`receipt-text`) · 임직원 관리(`users`) |

- 사용자 영역: 오더 고객사 = `샘플카페 / cafe@example.com`, 선결제 고객사 = `예시랩스(주) / hr@example.com`. (실데이터 아닌 예시)
- 메뉴 이름은 앱의 메뉴 정의 파일에 적힌 글자를 그대로 쓴다(예: `카페 관리`, `매출 · 정산`, `사내카페 관리`).

## 모바일 셸 (mobile, 375×812)

데스크톱을 아래 규칙으로 변환한다. 프레임 id는 데스크톱 id + `-m`.

- **사이드바 → 햄버거 헤더**: `header`에 `span(p-icon='menu')` + `h4 <페이지명>`. 본문은 `body.flex.flex-col.gap-3`.
- **NAV 자체가 유즈케이스면 → 드로어(오프캔버스)**: 프레임 루트를 `nav.flex.flex-col.justify-between.h-full`로 두고 상단에 닫기 `span(p-icon='x')`. (기준 문서에 드로어 화면이 있으면 그 모양을 따른다)
- **넓은 테이블 → 카드 리스트**: 375px에 가로 테이블은 안 들어간다. 행을 `section.border.rounded.p-3` 카드로 바꾸고, 핵심 값 2개는 `.flex.items-center.justify-between` 상단 행에, 나머지는 `.text-small` 세로 나열.
- **우측 시트 → 풀스크린**: `span(p-icon='arrow-left')` + 제목 헤더의 독립 프레임.
- **다이얼로그 → 중앙 배치**: `body.flex.flex-col.items-center.justify-center.gap-4` 안에 카드.
- **탭/필터가 많으면 `nav.flex.gap-2(p-scrollbar-x)`** 로 가로 스크롤.
- **화면이 길면 수정 핵심 영역만 축약**하고, 축약했다는 사실을 프레임 주석(`//`)에 남긴다.

## 컴포넌트 패턴 (재사용 스니펫)

### 페이지 헤더
```pug-frame
header.flex.items-center.justify-between
    .flex.flex-col
        h4 <제목>
        div.text-small <서브타이틀>
    button.flex.items-center.gap-1(p-icon='<icon>') <액션>
```
- 히어로형(매출·정산 등 그라디언트 헤더)은 구조 키워드 대신 중립 `section`에 유틸리티: `section.flex.flex-col.gap-1.rounded.p-4.bg-blue-500.text-white`. (`header` 키워드는 흰 배경으로 매핑되어 bg 유틸리티가 안 먹을 수 있음)

### 탭 바
- 언더라인 탭: `nav.flex.gap-4` + `div.active <탭>` / `div <탭>`.
- 알약 탭: `nav.flex.gap-2` + `button.active <탭>` / `button <탭>`.

### 필터 버튼군
```pug-frame
section.flex.gap-2
    button.active 전체
    button 충전
    button 사용
```

### 테이블 (데스크톱)
고정폭 컬럼은 `.w-NN`, 가변은 `.flex-1`. 헤더행은 `.border-b.text-small`, 데이터행은 `.border-t`.
```pug-frame
section.flex.flex-col.border.rounded
    div.flex.items-center.gap-4.border-b.p-2.text-small
        div.w-16 종류
        div.flex-1 카페명
        div.w-28 금액(원)
    div.flex.items-center.gap-4.p-2
        div.w-16 충전
        div.flex-1 샘플카페 판교역점
        div.w-28 300,000
```

### 페이지네이션 (20건 기준)
```pug-frame
section.flex.items-center.justify-between
    div.text-small 20건씩 보기
    section.flex.gap-1
        button.active 1
        button 2
        button(p-icon='chevron-right')
```
모바일은 `section.flex.items-center.justify-center.gap-1` 로 중앙 정렬.

### 토글/체크 카드 (on/off 설정)
매장 정보 탭의 `매장 노출`·`픽업예정시간 선택 노출`이 토글 카드다. on/off 설정을 추가할 땐 체크박스보다 **이 토글 카드 패턴**을 따른다(기존 UI 일관성).
```pug-frame
section.flex.flex-col.gap-2.border.rounded.p-4.flex-1.active   // 신규는 .active 강조
    .flex.items-center.gap-1
        div 선결제 사용
        span(p-tooltip='+ 선결제 사용 토글 카드') ?
    div.text-small <설명>
    toggle(p-on)
```

### 도넛 차트 (매출 구성 등)
pug-frame에 파이 프리미티브가 없다 → `image` 자리표시자 + 범례 리스트.
```pug-frame
section.flex.flex-col.gap-2.border.rounded.p-4.flex-1
    div.text-small 결제시스템별 매출
    image
    section.flex.flex-col.gap-1
        .flex.items-center.justify-between
            .flex.items-center.gap-2
                span(p-icon='circle')
                div PG
            div.text-small ₩1,234,000 · 120건
```

### 지도 (선결제 카페 탐색 등)
지도는 `image` 자리표시자. 옆/아래에 `search` + 핀 목록(`div ...(p-icon='map-pin')`).

### 다이얼로그 / 시트
- 다이얼로그: `main.flex.items-center.justify-center` → `section.border.rounded.p-5` 카드, 우하단 `button` / `button.active`.
- 우측 시트: `main.flex.flex-row.gap-4` 로 좌측 목록 + `section.w-80.border.rounded.p-4` 시트, 시트 상단 닫기 `span(p-icon='x')`.

## 자주 하는 실수

- 속성은 글자 앞에 둔다: `div(p-tooltip='...') 선결제` (O) / `div 선결제(p-tooltip='...')` (X — 괄호가 글자로 그려진다)
- 클래스는 속성보다 앞에 둔다: `section.flex(p-scrollbar-x)` (O) / `section(p-scrollbar-x).flex` (X)
- 프레임 키워드는 들여쓰기 0 이다. 화면 하나가 맨 위 블록 하나다
- `p-focus`·`p-tooltip`·`p-scrollbar` 와 Tailwind 유틸리티는 canvas·Obsidian 미리보기에서만 보인다. 정적 HTML 렌더에는 남지 않는다. 이 틀은 미리보기를 전제로 한다
- 아이콘 이름은 lucide 의 kebab-case 다. 모르면 https://lucide.dev/icons/ 에서 확인한다
- 한 요소에 `p-scrollbar-x` 와 `p-scrollbar-y` 를 함께 쓰지 않는다

## 그리는 순서

- 시나리오가 기존 화면을 바꾸는지, 새 화면인지 가른다. 바꾸면 「그리기 전에」대로 지금 화면부터 옮긴다
- 회원 유형에 맞는 데스크톱 틀과 사이드바 메뉴를 고르고, 「데스크톱 셸」의 규칙대로 메뉴 하나에 `.active` 를 붙인다
- 「컴포넌트 패턴」의 조각으로 본문을 채운다. 바뀐 요소에는 `.active` 와 말풍선을 붙인다
- 같은 블록에 「모바일 셸」 규칙으로 모바일 프레임을 더한다
- 「자주 하는 실수」를 보고, `skills/wireframe/check.mjs` 로 렌더와 식별자를 확인한다
