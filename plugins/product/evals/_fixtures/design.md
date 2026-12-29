# 제휴카페 임직원 할인 설계

2026-11-02 · @마스터 · 윤문 안 함

- 기준 코드: origin/main 0000000
- 입력: `out/requirements.md`
- 그림을 뺀 층: 인프라(이미 있는 주문 서버와 배치 실행기 안에서 끝난다), 도메인(주문 상태가 바뀌지 않는다)

## 필요한 결정

### 열린 결정

#### S 계산

- *S1. 할인 계산을 서비스 함수로 둔다* ->
    - 적용한 안: a. 서비스 함수 — 상태가 없어 테스트가 쉽다
    - 대안: b. 클래스 — 상태가 필요해지면 바꾼다
    - 걸린 곳: 컴포넌트 설계 `calcPartnerDiscount`

### 정해진 결정

- S2. 분담금을 별도 테이블에 저장한다 — 답: @확정 (2026-11-02 "b") — 반영한 곳: DB 변경점, 컴포넌트 설계 `SettlementJob`

## DB 변경점

| 테이블 | 한 행의 뜻 | 바뀌는 것 | 쓰는 컴포넌트 | 읽는 컴포넌트 | 보존 기간 |
| --- | --- | --- | --- | --- | --- |
| `partner_shares` | 카페 하나의 한 달 분담금 | + 테이블 전체 | `SettlementJob` | 정산 화면 | 5년 |

**카페마다 한 달에 분담금 한 행이 쌓인다**

```mermaid
erDiagram
    cafes ||--o{ partner_shares : "cafe_id"
    cafes {
        bigint id PK
    }
    partner_shares {
        bigint cafe_id UK "+ 카페. year_month 와 묶어 유일"
        char7 year_month UK "+ 정산 달"
        decimal_12_0 company_share "+ 회사 분담금(원)"
    }
    classDef add fill:#d4f5dd,stroke:#2e7d32,color:#1b5e20
    class partner_shares add
```

초록이 새 테이블이다. `id` 와 `created_at` 은 뺐다. 선은 코드로만 잇는 관계다. 테이블 생성 파일 하나를 배포 전에 적용한다.

## 요청 흐름

### 주문 결제

**라떼 2잔 주문은 할인 계산을 두 번 불러 8,800원을 받는다**

```mermaid
sequenceDiagram
    participant U as 임직원 앱
    participant C as ~ CheckoutService
    participant D as + calcPartnerDiscount
    U->>C: checkout(라떼 2잔, 11,800원)
    C->>D: + calcPartnerDiscount(5,900원) → 1,500원
    C->>D: + calcPartnerDiscount(5,900원) → 1,500원
    C-->>U: 결제 8,800원
```

위에서 아래로 읽는다. 잔마다 한 번씩 계산한다.

### 월 정산

**지난달 할인을 카페별로 모아 분담금 한 행씩 저장한다**

```mermaid
sequenceDiagram
    participant T as 배치 실행기
    participant J as + SettlementJob
    participant DB as DB
    T->>J: + run(지난달)
    J->>DB: + SELECT 카페별 할인 합계 3,000원
    J->>DB: + INSERT partner_shares 1행 (2,100원)
```

계산이 실패하면 E2 로 간다.

## 컴포넌트 설계

새 할인 계산은 기존 주문 결제 안에 붙고, 새 정산 작업은 이미 있는 배치 실행기에서 매달 돈다.

| 컴포넌트 | 책임 | 인터페이스 | 의존 | 추적 | 표기 |
|---|---|---|---|---|---|
| `calcPartnerDiscount` (새) | 한 잔의 할인액을 계산한다 | `calcPartnerDiscount(price: Won): Won` | — | 요구사항 1 인수 조건 1, 3 | @초안 (S1) |
| `CheckoutService` (기존) | 결제 금액을 계산한다 | `checkout(order: Order): Payment` | `calcPartnerDiscount` | 요구사항 1 인수 조건 1, 2 | @사실 (`src/order/checkout.ts`) |
| `SettlementJob` (새) | 지난달 분담금을 카페별로 계산한다 | `run(month: YearMonth): void` | `partner_shares` | 요구사항 2 인수 조건 1, 2 | @확정 (S2, 2026-11-02) |

## 오류 처리

| ID | 발생 자리 | 감지 | 사용자에게 보이는 것 | 복구 | 실패 방향 | 추적 | 표기 |
|---|---|---|---|---|---|---|---|
| E1 | `CheckoutService` 인증 확인 | 인증 플래그 없음 | 인증 안내 | 정가 결제 | 덜 줌 | 요구사항 1 인수 조건 2 | @초안 |
| E2 | `SettlementJob` 계산 | 예외 발생 | 없음 | 운영자 알림, 멱등 키 `cafe_id + year_month` 로 다시 실행 | 시끄러움 | 요구사항 2 인수 조건 2 | @초안 |

## 안전망

- 즉시 되돌림
    - 장치: 제휴 할인 기능 스위치. 끄면 정가 결제로 돌아간다 @초안
    - 걸린 컴포넌트: `CheckoutService`
    - 쓰는 때: 할인액이 틀리게 계산될 때

## 테스트 전략

- 층 고르는 기준
    - 단위: 요구사항 1 업무 규칙 표의 경계 행 (1,500원, 1,501원)
    - 통합: `SettlementJob` 과 `partner_shares`
    - E2E: 임직원 앱 결제 화면
- 테스트 더블: `SettlementJob` 에 고정 시계를 쓴다

## 요구사항 추적

인수 조건 5개 중 5개를 가리킨다 (2026-11-02).

| 인수 조건 | 컴포넌트 | 그림 | 오류 | 테스트 층 |
|---|---|---|---|---|
| 요구사항 1 인수 조건 1 | `CheckoutService` | 요청 흐름 「주문 결제」 | — | E2E |
| 요구사항 1 인수 조건 2 | `CheckoutService` | — | E1 | E2E |
| 요구사항 1 인수 조건 3 | `calcPartnerDiscount` | 요청 흐름 「주문 결제」 | — | 단위 |
| 요구사항 2 인수 조건 1 | `SettlementJob` | 요청 흐름 「월 정산」 | — | 통합 |
| 요구사항 2 인수 조건 2 | `SettlementJob` | — | E2 | 통합 |
