# 웹서비스 버전관리 와이어프레임

2026-11-30 · @마스터 · 윤문 안 함

## 개요

운영사 관리자가 어드민에서 웹어드민, DID, 웹오더의 버전을 올리고, 올린 기록을 본다.

- 입력: 같은 폴더의 `requirements.md`(이하 「요구사항」), `flow.md`(이하 「화면흐름」)
- 화면 모양은 어드민 기준 문서의 앱 관리 화면([[wireframes/어드민#^a-62]])의 탭 바, 버전 관리 표, 버전 수정 창을 빌렸다
- 새 화면 「서비스관리」는 화면 코드 `a-73` 을 받았다. 주소는 정하지 않았고 `design.md` 에서 정한다
- API 와 백엔드 변동사항은 `design.md` 에서 정한다. 아직 설계 문서가 없어 시나리오마다 두지 않았다
- 예시 값은 모든 프레임에서 같다. 웹어드민 3, DID 14, 웹오더 1(처음 값, 기록 없음). DID 를 14 에서 15 로 올리는 경우로 그렸다

| 프론트 | 화면 | 상태 | 시나리오 |
| --- | --- | --- | --- |
| 웹 어드민 (운영사) | 사이드바 | 수정 | 1 |
| 웹 어드민 (운영사) | 서비스관리 · 웹서비스 버전관리 탭 | 추가 | 9 |
| 웹 어드민 (직원) | 화면 구석 버전, 새로고침 뒤 안내 | 다음 차례 | — |
| 웹오더 | 화면 구석 버전, 새로고침 뒤 안내 | 다음 차례 | — |
| DID | 새로고침만 일어남, 보이는 변화 없음 | 다음 차례 | — |

- 운영사가 아닌 회원 유형(고객사, 공급사, 관리자)의 사이드바에는 서비스관리가 없다(요구사항 1 조건 5). 그 유형이 주소로 들어오는 경우의 처리는 화면흐름 「웹서비스 버전관리 탭」 아래 메모대로 `design.md` 에서 확인한다
- 「앱 관리」와 그 안의 「버전 관리」 탭([[wireframes/어드민#^a-62]])은 바꾸지 않는다

## 시나리오

### 사이드바에 '서비스관리' 메뉴가 보인다
**권한**: 운영사
**경로**: 운영사 어드민 - 사이드바
**AS-IS**: [[wireframes/어드민#^a-55]]

```pug-frame
desktop#a-55
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog' p-tooltip='+ 서비스관리 메뉴') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        // 대시보드 본문은 바뀌지 않아 축약
        main.flex.flex-col.gap-4
            header.flex.items-center.gap-2
                h4 대시보드

// 모바일: 사이드바 → 드로어
mobile#a-55-m
    nav.flex.flex-col.justify-between.h-full
        .flex.flex-col.gap-6
            section.flex.items-center.justify-between
                .flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                span(p-icon='x')
            section.flex.flex-col.gap-1
                div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                div.flex.items-center.gap-2(p-icon='package') 상품관리
                div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                div.flex.items-center.gap-2(p-icon='users') 사용자관리
                div.flex.items-center.gap-2(p-icon='store') 매장관리
                div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                div.flex.items-center.gap-2.active(p-icon='server-cog' p-tooltip='+ 서비스관리 메뉴') 서비스관리
                div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                div.flex.items-center.gap-2(p-icon='image') 배너 관리
                div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
        section.flex.items-center.gap-2
            circle(p-icon='user')
            .flex.flex-col
                div OPERATOR
                div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[wireframes/어드민#^a-55]] · 변경(~)
- **맥락**: 운영사 관리자가 웹서비스 버전을 관리할 메뉴가 필요하다. 근거: 요구사항 1 조건 1·5, 화면흐름 결정 M1
- **결정**
    - `+` 서비스관리 메뉴. 앱 관리 바로 아래. 누르면 서비스관리 화면([[#^a-73]])이 열리고 「웹서비스 버전관리」 탭이 먼저 열린다. 운영사 유형에만 보인다. 자리(앱 관리 바로 아래)는 초안이다
- **결과**: 운영사 사이드바 메뉴가 12개에서 13개가 된다. 다른 회원 유형의 사이드바는 바뀌지 않는다. 아이콘(`server-cog`)은 예시다

---
### 서비스관리의 웹서비스 버전관리 탭에서 세 웹서비스의 지금 버전을 본다 ^a-73
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭

```pug-frame
desktop#a-73
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        main.flex.flex-col.gap-4
            header.flex.items-center.gap-2
                h4 서비스관리
            nav.flex.border.rounded.active(p-tooltip='+ 탭 바')
                div.flex-1.active 웹서비스 버전관리
            section.flex.flex-col.active(p-tooltip='+ 제목과 설명')
                div 웹서비스 버전관리
                div.text-small 웹어드민, DID, 웹오더의 버전을 관리합니다.
            section.flex.flex-col.border.rounded
                div.flex.items-center.gap-4.border-b.p-2.text-small
                    div.flex-1.active(p-tooltip='+ 서비스 열') 서비스
                    div.w-24.active(p-tooltip='+ 지금 버전 열') 지금 버전
                    div.w-24 작업
                    div.w-12 기록
                div.flex.items-center.gap-4.p-2.active(p-tooltip='+ 서비스 줄')
                    div.flex-1 웹어드민
                    div.w-24 3
                    button.w-24.active(p-tooltip='+ 올리기 버튼') 올리기
                    span.w-12.active(p-icon='chevron-down' p-tooltip='+ 기록 펼침')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 DID
                    div.w-24 14
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 웹오더
                    div.w-24 1
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')

// 모바일: 표 → 서비스 카드
mobile#a-73-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.gap-3
        nav.flex.border.rounded.active(p-tooltip='+ 탭 바')
            div.flex-1.active 웹서비스 버전관리
        section.flex.flex-col.active(p-tooltip='+ 제목과 설명')
            div 웹서비스 버전관리
            div.text-small 웹어드민, DID, 웹오더의 버전을 관리합니다.
        section.flex.items-center.justify-between.border.rounded.p-3.active(p-tooltip='+ 서비스 줄')
            .flex.flex-col
                div 웹어드민
                div.text-small 지금 버전 3
            .flex.items-center.gap-2
                button.active(p-tooltip='+ 올리기 버튼') 올리기
                span.active(p-icon='chevron-down' p-tooltip='+ 기록 펼침')
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div DID
                div.text-small 지금 버전 14
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div 웹오더
                div.text-small 지금 버전 1
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 배포 뒤 운영사 관리자가 웹서비스마다 버전을 올려 켜 둔 화면이 새 버전을 받게 한다. 근거: 요구사항 1 조건 1·3·8, 화면흐름 결정 M1·M4
- **결정**
    - `+` 탭 바. 「웹서비스 버전관리」 칸 하나. 서비스관리를 열면 이 탭이 먼저 열린다
    - `+` 제목과 설명. 제목 「웹서비스 버전관리」, 설명 「웹어드민, DID, 웹오더의 버전을 관리합니다.」 설명 문구는 초안이다
    - `+` 서비스 줄. 웹어드민, DID, 웹오더 세 줄. 이 순서로 고정하고 추가·삭제 버튼은 없다. 순서는 초안이다
    - `+` 서비스 열. 서비스 이름
    - `+` 지금 버전 열. 그 서비스의 지금 버전 숫자. 처음 값은 1 이다(요구사항 1 조건 8)
    - `+` 올리기 버튼. 작업 열. 누르면 그 서비스의 버전 올리기 창(`a-73-bump`)이 열린다
    - `+` 기록 펼침. 줄 맨 끝 화살표. 화면을 열면 세 줄 모두 접혀 있다. 펼친 모습은 `a-73-history`
    - (모바일) 표 대신 서비스마다 카드 하나. 카드에 이름, 지금 버전, 올리기 버튼, 기록 펼침을 둔다
- **결과**: 버전 값을 읽는 요청이 하나 생긴다. 자세한 것은 `design.md`
- **버린 안**: 앱 관리의 버전 관리 탭에 웹 세 줄을 더하는 안. 앱 버전(스토어로 보냄)과 웹 버전(스스로 새로고침)은 값 모양과 뜻이 다르다(요구사항 「앱 버전 관리와의 차이」). 메뉴 자리는 마스터가 서비스관리로 정했다(화면흐름 M1)

---
### 서비스 줄의 기록을 펼치면 최근 10건이 보인다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - DID 줄 - 기록 펼침

```pug-frame
desktop#a-73-history
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        main.flex.flex-col.gap-4
            header.flex.items-center.gap-2
                h4 서비스관리
            nav.flex.border.rounded
                div.flex-1.active 웹서비스 버전관리
            section.flex.flex-col
                div 웹서비스 버전관리
                div.text-small 웹어드민, DID, 웹오더의 버전을 관리합니다.
            section.flex.flex-col.border.rounded
                div.flex.items-center.gap-4.border-b.p-2.text-small
                    div.flex-1 서비스
                    div.w-24 지금 버전
                    div.w-24 작업
                    div.w-12 기록
                div.flex.items-center.gap-4.p-2
                    div.flex-1 웹어드민
                    div.w-24 3
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 DID
                    div.w-24 14
                    button.w-24 올리기
                    span.w-12.active(p-icon='chevron-up' p-tooltip='~ 기록 펼침')
                section.flex.flex-col.gap-2.border-t.p-4.active(p-tooltip='+ 기록 표')
                    div.flex.items-center.gap-4.border-b.p-2.text-small
                        div.flex-1 바꾼 사람
                        div.w-40 시각
                        div.w-32 바꾸기 전 → 뒤
                        div.w-28 force-update
                    div.flex.items-center.gap-4.p-2
                        div.flex-1
                        div.w-40 2026-11-30 14:00
                        div.w-32 13 → 14
                        div.w-28 켬
                    div.flex.items-center.gap-4.p-2.border-t
                        div.flex-1
                        div.w-40 2026-11-28 10:12
                        div.w-32 12 → 13
                        div.w-28 끔
                    div.flex.items-center.gap-4.p-2.border-t
                        div.flex-1
                        div.w-40 2026-11-25 18:30
                        div.w-32 11 → 12
                        div.w-28 끔
                    // 한 페이지 10건 중 3건만 그림
                    section.flex.justify-end.gap-1.active(p-tooltip='+ 페이지 이동')
                        button(p-icon='chevron-left')
                        button.active 1
                        button 2
                        button(p-icon='chevron-right')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 웹오더
                    div.w-24 1
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')

// 모바일: DID 카드 아래에 기록 카드
mobile#a-73-history-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.gap-3
        nav.flex.border.rounded
            div.flex-1.active 웹서비스 버전관리
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div 웹어드민
                div.text-small 지금 버전 3
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
        section.flex.flex-col.gap-2.border.rounded.p-3
            .flex.items-center.justify-between
                .flex.flex-col
                    div DID
                    div.text-small 지금 버전 14
                .flex.items-center.gap-2
                    button 올리기
                    span.active(p-icon='chevron-up' p-tooltip='~ 기록 펼침')
            section.flex.flex-col.gap-2.active(p-tooltip='+ 기록 표')
                .flex.flex-col.border-t.p-2
                    .flex.items-center.justify-between
                        div 13 → 14
                        div.text-small force-update 켬
                    div.text-small 2026-11-30 14:00
                .flex.flex-col.border-t.p-2
                    .flex.items-center.justify-between
                        div 12 → 13
                        div.text-small force-update 끔
                    div.text-small 2026-11-28 10:12
            section.flex.items-center.justify-center.gap-1.active(p-tooltip='+ 페이지 이동')
                button.active 1
                button 2
                button(p-icon='chevron-right')
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div 웹오더
                div.text-small 지금 버전 1
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 누가 언제 어떤 값으로 올렸는지 줄마다 본다. 근거: 요구사항 1 조건 4·6, 화면흐름 결정 M3
- **결정**
    - `~` 기록 펼침. 누르면 그 줄 바로 아래에 기록 표가 펼쳐지고, 다시 누르면 접힌다. 한 번에 한 줄만 펼쳐지고, 다른 줄을 펼치면 앞서 펼친 줄은 접힌다. 한 줄만 펼치는 것은 초안이다
    - `+` 기록 표. 열은 바꾼 사람 · 시각(`2026-11-30 14:00`) · 바꾸기 전 → 뒤 값(`13 → 14`) · force-update(켬/끔). 최근 것이 위에 오고 한 페이지에 10건이다. 열 순서와 최근 것이 위인 것은 초안이다. 바꾼 사람 칸은 지금 비워 둔다. 어드민 계정을 사람마다 나눠 쓰지 않아 계정 값으로는 누가 바꿨는지 알 수 없기 때문이다(마스터 답 W1, 2026-11-30)
    - `+` 페이지 이동. 페이지 번호와 이전·다음. 누르면 그 줄의 기록 표만 바뀐다. 그 줄의 기록이 10건을 넘을 때만 보인다. 10건 이하일 때 숨기는 것은 초안이다
    - (모바일) 기록 한 건을 두 줄로 보여 준다. 윗줄에 바꾸기 전 → 뒤 값과 force-update, 아랫줄에 시각. 바꾼 사람은 비워 두므로 보여 주지 않는다
- **결과**: 줄마다 기록을 10건씩 받아 오는 요청이 하나 생긴다. 자세한 것은 `design.md`

---
### 올린 기록이 없는 줄을 펼치면 빈 상태가 보인다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - 웹오더 줄 - 기록 펼침

```pug-frame
desktop#a-73-history-empty
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        main.flex.flex-col.gap-4
            header.flex.items-center.gap-2
                h4 서비스관리
            nav.flex.border.rounded
                div.flex-1.active 웹서비스 버전관리
            section.flex.flex-col
                div 웹서비스 버전관리
                div.text-small 웹어드민, DID, 웹오더의 버전을 관리합니다.
            section.flex.flex-col.border.rounded
                div.flex.items-center.gap-4.border-b.p-2.text-small
                    div.flex-1 서비스
                    div.w-24 지금 버전
                    div.w-24 작업
                    div.w-12 기록
                div.flex.items-center.gap-4.p-2
                    div.flex-1 웹어드민
                    div.w-24 3
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 DID
                    div.w-24 14
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 웹오더
                    div.w-24 1
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-up')
                .flex.justify-center.border-t.p-4.active(p-tooltip='+ 빈 상태')
                    div.text-small 아직 올린 기록이 없습니다.

mobile#a-73-history-empty-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.gap-3
        nav.flex.border.rounded
            div.flex-1.active 웹서비스 버전관리
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div 웹어드민
                div.text-small 지금 버전 3
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div DID
                div.text-small 지금 버전 14
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
        section.flex.flex-col.gap-2.border.rounded.p-3
            .flex.items-center.justify-between
                .flex.flex-col
                    div 웹오더
                    div.text-small 지금 버전 1
                .flex.items-center.gap-2
                    button 올리기
                    span(p-icon='chevron-up')
            .flex.justify-center.border-t.p-3.active(p-tooltip='+ 빈 상태')
                div.text-small 아직 올린 기록이 없습니다.
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 처음 값 1 에서 한 번도 올리지 않은 서비스는 기록이 0건이다. 근거: 요구사항 1 조건 8, 화면흐름 「웹서비스 버전관리 탭」 빈 상태 행
- **결정**
    - `+` 빈 상태. 기록 표 자리에 「아직 올린 기록이 없습니다.」를 보여 준다. 펼친 줄의 기록이 0건일 때만 보인다. 문구는 초안이다. 페이지 이동은 보이지 않는다

---
### 줄의 '올리기'를 누르면 force-update 를 정하는 창이 열린다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - DID 줄 - 올리기

```pug-frame
desktop#a-73-bump
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        // 웹서비스 버전관리 탭 위에 뜨는 창
        main.flex.items-center.justify-center
            section.flex.flex-col.gap-4.border.rounded.p-5.w-96
                .flex.items-center.justify-between
                    h4.active(p-tooltip='+ 제목') DID 버전 올리기
                    span(p-icon='x')
                section.flex.items-center.justify-between.border.rounded.p-4.active
                    .flex.flex-col
                        .flex.items-center.gap-1
                            div force-update
                            span(p-tooltip='+ force-update 스위치') ?
                        div.text-small.active(p-tooltip='+ force-update 설명') 켜면 켜 둔 화면이 바로 새로고침되고, 끄면 그날 자정에 새로고침됩니다.
                    .flex.items-center.gap-2
                        div.text-small OFF
                        toggle
                section.flex.justify-end.gap-2
                    button.active(p-tooltip='+ 취소 버튼') 취소
                    button.active(p-tooltip='+ 다음 버튼') 다음

mobile#a-73-bump-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.items-center.justify-center.gap-4
        section.flex.flex-col.gap-3.border.rounded.p-4
            .flex.items-center.justify-between
                h4.active(p-tooltip='+ 제목') DID 버전 올리기
                span(p-icon='x')
            section.flex.items-center.justify-between.border.rounded.p-3.active
                .flex.flex-col
                    .flex.items-center.gap-1
                        div force-update
                        span(p-tooltip='+ force-update 스위치') ?
                    div.text-small.active(p-tooltip='+ force-update 설명') 켜면 켜 둔 화면이 바로 새로고침되고, 끄면 그날 자정에 새로고침됩니다.
                toggle
            section.flex.justify-end.gap-2
                button.active(p-tooltip='+ 취소 버튼') 취소
                button.active(p-tooltip='+ 다음 버튼') 다음
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 버전을 올릴 때마다 force-update 를 켤지 정한다. 정하는 창과 확인하는 창을 나눈다. 근거: 요구사항 1 조건 3·10·11, 화면흐름 결정 M2
- **결정**
    - `+` 제목. 「DID 버전 올리기」처럼 서비스 이름이 들어간다. 문구는 초안이다
    - `+` force-update 스위치. 켬/끔. 창을 열 때마다 「끔」으로 시작한다(요구사항 1 조건 11). 어드민의 기존 토글 카드 모양을 따랐다
    - `+` force-update 설명. 「켜면 켜 둔 화면이 바로 새로고침되고, 끄면 그날 자정에 새로고침됩니다.」 요구사항 1 업무 규칙을 화면 문구로 옮긴 것이고 문구는 초안이다
    - `+` 취소 버튼. 창이 닫히고 버전은 바뀌지 않는다. 오른쪽 위 닫기도 같다(닫기 아이콘은 초안)
    - `+` 다음 버튼. 올리기 확인 창(`a-73-confirm`, 켰으면 `a-73-confirm-force`)이 열린다. 스위치 값을 그대로 가져간다
- **결과**: 이 창에서는 아무것도 저장하지 않는다. 저장은 확인 창의 「올리기」에서만 일어난다

---
### force-update 를 끄고 '다음'을 누르면 바뀔 값을 확인받는다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - DID 줄 - 올리기 - 다음

```pug-frame
desktop#a-73-confirm
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        main.flex.items-center.justify-center
            section.flex.flex-col.gap-4.border.rounded.p-5.w-96
                div.active(p-tooltip='+ 바뀔 값 문구') DID 버전을 14에서 15로 올립니다
                section.flex.justify-end.gap-2
                    button.active(p-tooltip='+ 이전 버튼') 이전
                    button.active(p-tooltip='+ 올리기 버튼') 올리기

mobile#a-73-confirm-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.items-center.justify-center.gap-4
        section.flex.flex-col.gap-3.border.rounded.p-4
            div.active(p-tooltip='+ 바뀔 값 문구') DID 버전을 14에서 15로 올립니다
            section.flex.justify-end.gap-2
                button.active(p-tooltip='+ 이전 버튼') 이전
                button.active(p-tooltip='+ 올리기 버튼') 올리기
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 올린 버전은 되돌릴 수 없어 바뀔 값을 한 번 더 보여 주고 확인받는다. 근거: 요구사항 1 조건 2·3, 화면흐름 결정 M2
- **결정**
    - `+` 바뀔 값 문구. 「DID 버전을 14에서 15로 올립니다」. 숫자는 창이 열린 순간의 지금 버전과 거기에 1을 더한 값이다
    - `+` 이전 버튼. 버전 올리기 창(`a-73-bump`)으로 돌아간다. 스위치 값은 그대로 남는다
    - `+` 올리기 버튼. 누르면 저장한다. 성공하면 `a-73-done`, 다른 관리자가 먼저 올렸으면 `a-73-conflict`, 저장에 실패하면 `a-73-error` 가 된다
- **결과**: 버전을 1 올리는 저장 요청이 하나 생긴다. 바꾼 사람·시각·전 값·force-update 를 함께 남긴다(요구사항 1 조건 4). 자세한 것은 `design.md`

---
### force-update 를 켜고 '다음'을 누르면 바뀔 값과 경고가 함께 보인다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - DID 줄 - 올리기 - force-update 켬 - 다음

```pug-frame
desktop#a-73-confirm-force
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        main.flex.items-center.justify-center
            section.flex.flex-col.gap-4.border.rounded.p-5.w-96
                div DID 버전을 14에서 15로 올립니다
                section.flex.flex-col.gap-1.active(p-tooltip='+ force-update 경고')
                    div.text-red-600(p-icon='triangle-alert') 켜 둔 화면이 모두 바로 새로고침됩니다
                    div.text-small.text-red-600 올린 버전은 되돌릴 수 없습니다.
                section.flex.justify-end.gap-2
                    button 이전
                    button.active 올리기

mobile#a-73-confirm-force-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.items-center.justify-center.gap-4
        section.flex.flex-col.gap-3.border.rounded.p-4
            div DID 버전을 14에서 15로 올립니다
            section.flex.flex-col.gap-1.active(p-tooltip='+ force-update 경고')
                div.text-red-600(p-icon='triangle-alert') 켜 둔 화면이 모두 바로 새로고침됩니다
                div.text-small.text-red-600 올린 버전은 되돌릴 수 없습니다.
            section.flex.justify-end.gap-2
                button 이전
                button.active 올리기
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: force-update 버전은 켜 둔 화면을 곧바로 새로고침하고 되돌릴 수 없다. 잘못 올리는 일을 줄이려고 경고를 함께 보여 준다. 근거: 요구사항 1 조건 9, 결정 A6, 화면흐름 결정 M2
- **결정**
    - `+` force-update 경고. 바뀔 값 문구 아래에 「켜 둔 화면이 모두 바로 새로고침됩니다」를 빨간 글자로 보여 주고, 그 아래에 「올린 버전은 되돌릴 수 없습니다.」를 붙인다. force-update 를 켰을 때만 보인다. 빨간 글자와 둘째 문구는 초안이다
    - 나머지 요소(바뀔 값 문구, 이전 버튼, 올리기 버튼)는 `a-73-confirm` 과 같다
- **결과**: 저장 요청에 force-update 켬이 실린다. 버전과 force-update 는 서비스마다 따로라, 이 경우 켜 둔 DID 화면만 다음 확인 때(1분 안) 새로고침된다(요구사항 2 조건 3). 웹어드민·웹오더는 그대로다

---
### 올리기에 성공하면 창이 닫히고 줄의 버전이 바뀐다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - DID 줄 - 올리기 - 다음 - 올리기

```pug-frame
desktop#a-73-done
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        main.flex.flex-col.gap-4
            header.flex.items-center.gap-2
                h4 서비스관리
            nav.flex.border.rounded
                div.flex-1.active 웹서비스 버전관리
            section.flex.flex-col
                div 웹서비스 버전관리
                div.text-small 웹어드민, DID, 웹오더의 버전을 관리합니다.
            section.flex.flex-col.border.rounded
                div.flex.items-center.gap-4.border-b.p-2.text-small
                    div.flex-1 서비스
                    div.w-24 지금 버전
                    div.w-24 작업
                    div.w-12 기록
                div.flex.items-center.gap-4.p-2
                    div.flex-1 웹어드민
                    div.w-24 3
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 DID
                    div.w-24.active(p-tooltip='~ 지금 버전') 15
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-up')
                section.flex.flex-col.gap-2.border-t.p-4
                    div.flex.items-center.gap-4.border-b.p-2.text-small
                        div.flex-1 바꾼 사람
                        div.w-40 시각
                        div.w-32 바꾸기 전 → 뒤
                        div.w-28 force-update
                    div.flex.items-center.gap-4.p-2.active(p-tooltip='+ 새 기록')
                        div.flex-1
                        div.w-40 2026-11-30 15:20
                        div.w-32 14 → 15
                        div.w-28 끔
                    div.flex.items-center.gap-4.p-2.border-t
                        div.flex-1
                        div.w-40 2026-11-30 14:00
                        div.w-32 13 → 14
                        div.w-28 켬
                    section.flex.justify-end.gap-1
                        button(p-icon='chevron-left')
                        button.active 1
                        button 2
                        button(p-icon='chevron-right')
                div.flex.items-center.gap-4.p-2.border-t
                    div.flex-1 웹오더
                    div.w-24 1
                    button.w-24 올리기
                    span.w-12(p-icon='chevron-down')
            section.flex.justify-center
                div.border.rounded.p-3.active(p-icon='circle-check' p-tooltip='+ 올린 뒤 안내') DID 버전을 15로 올렸어요

mobile#a-73-done-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.gap-3
        nav.flex.border.rounded
            div.flex-1.active 웹서비스 버전관리
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div 웹어드민
                div.text-small 지금 버전 3
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
        section.flex.flex-col.gap-2.border.rounded.p-3
            .flex.items-center.justify-between
                .flex.flex-col
                    div DID
                    div.text-small.active(p-tooltip='~ 지금 버전') 지금 버전 15
                .flex.items-center.gap-2
                    button 올리기
                    span(p-icon='chevron-up')
            .flex.flex-col.border-t.p-2.active(p-tooltip='+ 새 기록')
                .flex.items-center.justify-between
                    div 14 → 15
                    div.text-small force-update 끔
                div.text-small 2026-11-30 15:20
            .flex.flex-col.border-t.p-2
                .flex.items-center.justify-between
                    div 13 → 14
                    div.text-small force-update 켬
                div.text-small 2026-11-30 14:00
        section.flex.items-center.justify-between.border.rounded.p-3
            .flex.flex-col
                div 웹오더
                div.text-small 지금 버전 1
            .flex.items-center.gap-2
                button 올리기
                span(p-icon='chevron-down')
        section.flex.justify-center
            div.border.rounded.p-3.active(p-icon='circle-check' p-tooltip='+ 올린 뒤 안내') DID 버전을 15로 올렸어요
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 올린 결과를 창을 닫은 뒤 표에서 바로 확인하게 한다. 근거: 요구사항 1 조건 2·6, 화면흐름 「웹서비스 버전관리 탭」 올린 뒤 표와 안내 행
- **결정**
    - `~` 지금 버전. 창이 닫히고 그 줄의 지금 버전이 새 값(15)으로 바뀐다
    - `+` 새 기록. 그 줄의 기록이 펼쳐져 있었으면 새 기록이 맨 위에 붙고 첫 페이지로 돌아간다. 접혀 있었으면 접힌 채로 둔다. 첫 페이지로 돌아가는 것과 접힌 채로 두는 것은 초안이다
    - `+` 올린 뒤 안내. 화면 아래에 「DID 버전을 15로 올렸어요」가 잠깐 뜬다. 문구는 초안이다
- **결과**: 켜 둔 DID 화면은 force-update 를 껐으므로 그날 자정에 새로고침된다(요구사항 1 업무 규칙)

---
### 다른 관리자가 먼저 올렸으면 저장되지 않고 새 값으로 다시 확인받는다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - DID 줄 - 올리기 - 다음 - 올리기

```pug-frame
desktop#a-73-conflict
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        // 창은 열린 채로 남는다. 뒤의 탭 DID 줄도 15 로 바뀐다
        main.flex.items-center.justify-center
            section.flex.flex-col.gap-4.border.rounded.p-5.w-96
                div.text-small.text-red-600.active(p-icon='circle-alert' p-tooltip='+ 오류 상태 (바뀔 값 위)') 다른 관리자가 먼저 DID 버전을 15로 올렸어요. 바뀐 값을 확인하고 다시 올려 주세요.
                div.active(p-tooltip='~ 바뀔 값 문구') DID 버전을 15에서 16으로 올립니다
                section.flex.justify-end.gap-2
                    button 이전
                    button.active 올리기

mobile#a-73-conflict-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.items-center.justify-center.gap-4
        section.flex.flex-col.gap-3.border.rounded.p-4
            div.text-small.text-red-600.active(p-icon='circle-alert' p-tooltip='+ 오류 상태 (바뀔 값 위)') 다른 관리자가 먼저 DID 버전을 15로 올렸어요. 바뀐 값을 확인하고 다시 올려 주세요.
            div.active(p-tooltip='~ 바뀔 값 문구') DID 버전을 15에서 16으로 올립니다
            section.flex.justify-end.gap-2
                button 이전
                button.active 올리기
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 두 관리자가 같은 서비스를 동시에 올리면 한 번만 올라야 한다. 근거: 요구사항 1 조건 7
- **결정**
    - `+` 오류 상태 (바뀔 값 위). 저장되지 않고 「다른 관리자가 먼저 DID 버전을 15로 올렸어요. 바뀐 값을 확인하고 다시 올려 주세요.」가 뜬다. 저장하는 순간의 지금 버전이 창을 연 때와 다를 때 보인다. 창은 열린 채로 남는다. 문구, 위치, 창을 남기는 것은 초안이다
    - `~` 바뀔 값 문구. 지금 값 기준(「DID 버전을 15에서 16으로 올립니다」)으로 바뀐다. 뒤의 탭 DID 줄도 15 로 바뀐다
    - 다시 「올리기」를 누르면 16 으로 올라가고 `a-73-done` 처럼 끝난다. 「이전」으로 돌아가 force-update 를 다시 고를 수도 있다
- **결과**: 저장 요청에 창을 연 때의 버전이 실려야 서버가 다른 값인지 알 수 있다. 자세한 것은 `design.md`
- **버린 안**: 오류를 띄우고 창을 닫는 안. 관리자가 「내가 올리려던 배포가 이미 반영됐는지」를 보고 올릴지 다시 고르게 하려고 창을 남겼다(화면흐름 「올리기 확인 창」 메모)

---
### 저장에 실패하면 버튼 위에 오류가 뜨고 창이 남는다
**권한**: 운영사
**경로**: 운영사 어드민 - 서비스관리 - 웹서비스 버전관리 탭 - DID 줄 - 올리기 - 다음 - 올리기

```pug-frame
desktop#a-73-error
    .flex.h-full
        nav.flex.flex-col.justify-between.w-60
            .flex.flex-col.gap-6
                section.flex.items-center.gap-2
                    circle(p-icon='box')
                    div 예시랩스
                section.flex.flex-col.gap-1
                    div.flex.items-center.gap-2(p-icon='layout-dashboard') 대시보드
                    div.flex.items-center.gap-2(p-icon='building-2') 고객사 관리
                    div.flex.items-center.gap-2(p-icon='package') 상품관리
                    div.flex.items-center.gap-2(p-icon='shopping-cart') 주문관리
                    div.flex.items-center.gap-2(p-icon='users') 사용자관리
                    div.flex.items-center.gap-2(p-icon='store') 매장관리
                    div.flex.items-center.gap-2(p-icon='smartphone') 앱 관리
                    div.flex.items-center.gap-2.active(p-icon='server-cog') 서비스관리
                    div.flex.items-center.gap-2(p-icon='coffee') 카페 관리
                    div.flex.items-center.gap-2(p-icon='image') 배너 관리
                    div.flex.items-center.gap-2(p-icon='archive') 반납함 관리
                    div.flex.items-center.gap-2(p-icon='ticket') 쿠폰 관리
                    div.flex.items-center.gap-2(p-icon='languages') 키오스크 번역 관리
            section.flex.items-center.gap-2
                circle(p-icon='user')
                .flex.flex-col
                    div OPERATOR
                    div.text-small ops@example.com
            span(p-icon='chevrons-up-down')
        main.flex.items-center.justify-center
            section.flex.flex-col.gap-4.border.rounded.p-5.w-96
                div DID 버전을 14에서 15로 올립니다
                div.text-small.text-red-600.active(p-icon='circle-alert' p-tooltip='+ 오류 상태 (버튼 위)') 버전을 올리지 못했어요. 다시 시도해 주세요.
                section.flex.justify-end.gap-2
                    button 이전
                    button.active 올리기

mobile#a-73-error-m
    header.flex.items-center.gap-2
        span(p-icon='menu')
        h4 서비스관리
    body.flex.flex-col.items-center.justify-center.gap-4
        section.flex.flex-col.gap-3.border.rounded.p-4
            div DID 버전을 14에서 15로 올립니다
            div.text-small.text-red-600.active(p-icon='circle-alert' p-tooltip='+ 오류 상태 (버튼 위)') 버전을 올리지 못했어요. 다시 시도해 주세요.
            section.flex.justify-end.gap-2
                button 이전
                button.active 올리기
```

##### 변동사항
- **상태**: 초안 (2026-11-30)
- **대상**: [[#^a-73]] · 신규(+)
- **맥락**: 인터넷이 끊기거나 서버가 응답하지 않으면 버전이 오르지 않았음을 알려야 한다. 근거: 화면흐름 「올리기 확인 창」 오류 상태(버튼 위) 행
- **결정**
    - `+` 오류 상태 (버튼 위). 저장되지 않고 「버전을 올리지 못했어요. 다시 시도해 주세요.」가 뜬다. 창은 열린 채로 남고 바뀔 값 문구는 그대로다. 문구와 위치는 초안이다
- **결과**: 다시 「올리기」를 누르면 같은 저장 요청을 다시 보낸다. 그 사이 다른 관리자가 올렸으면 `a-73-conflict` 가 된다
