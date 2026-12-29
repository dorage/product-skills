# ERD 는 바뀌는 테이블과 바로 이어진 테이블만 그린다

테이블과 컬럼은 한 번 운영에 나가면 되돌리기 어렵다. 그래서 지금 DB 와 무엇이 달라지는지가 그림에서 바로 보여야 한다. 바뀌지 않는 테이블까지 그리면 달라지는 곳이 묻힌다.

## 그리는 때

- **MUST** 테이블, 컬럼, 관계, 유일 키, 인덱스가 바뀌거나, 이미 있는 행의 값을 한꺼번에 고치면 그린다
- **MUST NOT** 이미 있는 테이블을 읽고 쓰기만 하는 변경에 그리기. 무엇을 읽고 쓰는지는 [[request-flow-diagram]] 이 보여 준다

## 그리는 법

- **MUST** 그림 앞에 바뀌는 테이블마다 한 행인 표를 둔다. 열은 테이블, 한 행의 뜻, 바뀌는 것, 보존 기간이다. 모두 새 테이블이면 「바뀌는 것」 열을 뺀다. 새 테이블인지는 그림의 색이 보여 준다
- **MUST NOT** 어느 컴포넌트가 테이블을 읽고 쓰는지 표나 그림에 적기. [[request-flow-diagram]] 의 화살표와 같은 내용이다. 단, 이번 요청 흐름에 나오지 않는 곳이 그 테이블을 읽거나 쓰면 그림 아래에 한 줄로 적는다
- **MUST** ```mermaid `erDiagram` 으로 그린다. 새 테이블은 컬럼을 모두, 고치는 테이블은 키와 바뀌는 컬럼만, 바로 이어진 테이블은 키만 적는다
- **MUST** 색과 `+`·`~` 는 `origin/main` 의 DB 를 기준으로 붙인다. 열린 PR 에만 있는 테이블도 새 테이블이다
- **MUST** 컬럼마다 타입을 적고, 금액은 소수점 자릿수까지 적는다. `decimal(12,0)` 은 `decimal_12_0` 으로 쓴다. 옛 mermaid 가 괄호 안 쉼표를 읽지 못한다
- **SHOULD** 컬럼 설명에 `NULL` 의 뜻을 적는다 (예: `"NULL=판매 중"`)
- **SHOULD** 모든 테이블에 있는 컬럼(`created_at` 등)은 빼고, 뺐다고 그림 아래에 적는다. 관계선이 DB 외래키인지 코드로만 잇는 것인지도 적는다
- **SHOULD** 테이블이 6개를 넘으면 도메인 단위로 그림을 나눈다
- **MUST** 그림 아래에 적용 방법(마이그레이션 파일, 순서)을 적는다. 되돌릴 수 없으면 「안전망」에서 다룬다

## 예

```mermaid
erDiagram
    orders ||--o{ order_discounts : "order_id"
    orders {
        bigint id PK
        int discount_total "+ 할인 합계(원). NOT NULL, 기본 0"
    }
    order_discounts {
        bigint order_id UK "+ 주문. line_no 와 묶어 유일"
        int line_no UK "+ 잔 번호"
        decimal_12_0 amount "+ 할인액(원)"
    }
    classDef add fill:#d4f5dd,stroke:#2e7d32,color:#1b5e20
    classDef mod fill:#fff1cc,stroke:#e0a100,color:#5d4300
    class order_discounts add
    class orders mod
```

## 쓰는 때

- **MUST** `product:design` 이 설계 문서에 넣을 그림을 고르고 그릴 때 읽는다
