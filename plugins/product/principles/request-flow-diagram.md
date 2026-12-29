# 요청 흐름 그림은 요청 하나가 애플리케이션 안에서 거치는 길을 그린다

기능 대부분은 이미 있는 서버 안에서 요청을 새로 받거나 다르게 처리하는 일이다. 요청 하나가 어떤 컴포넌트를 거쳐 무엇을 읽고 쓰는지 보이면, 구현자는 어디를 고칠지 바로 안다.

## 그리는 때

- **MUST** 요청이 새로 생기거나, 있던 요청의 처리 순서·읽고 쓰는 곳·응답·거부 조건이 바뀌면 그린다. 요청은 화면이나 API 호출, 배치 실행, 이벤트 수신이다
- **MUST NOT** 바뀌지 않는 요청을 참고로 그리기

## 그리는 법

- **MUST** ```mermaid `sequenceDiagram` 으로, 그림 하나에 성공 경로 하나를 그린다. 실패는 「오류 처리」의 오류 ID 로 가리킨다. 단, 두 요청이 같은 데이터를 다투는 것이 설계의 핵심이면 그 다툼을 그림 하나로 그린다
- **MUST** 참여자는 부르는 쪽, 「컴포넌트 설계」의 컴포넌트, 저장소다. 로드밸런서나 CDN 같은 인프라는 넣지 않는다
- **MUST** 시나리오와 숫자는 요구사항 문서 「핵심 흐름」의 예시를 그대로 쓴다. 새 예시를 지어내지 않는다
- **MUST** 저장소로 가는 메시지에 하는 일과 테이블을 적는다 (예: `INSERT orders 1행`, `SELECT orders FOR UPDATE`). 트랜잭션이 있으면 시작과 끝도 메시지로 둔다
- **SHOULD** 그림 개수는 요구사항 개수 이하로 둔다. 모양이 같은 요청은 하나만 그리고, 나머지는 그림 아래에 이름과 다른 점만 적는다
- **SHOULD** 거부 조건이 3개 이상이고 따지는 순서에 따라 답이 달라지면, 같은 절에 판정 순서를 `flowchart TD` 로 더한다. 거부 상자에는 오류 ID 를 적는다
- **MUST** 이미 있는 캐시나 파일 저장소에 새 데이터를 쓰면, 그림 아래에 보존 기간을 적는다. 테이블의 보존 기간은 [[db-erd]] 가 맡는다

## 예

```mermaid
sequenceDiagram
    participant U as 임직원 앱
    participant C as ~ CheckoutService
    participant D as + calcPartnerDiscount
    participant DB as DB
    U->>C: checkout(라떼 2잔, 11,800원)
    C->>D: + calcPartnerDiscount(5,900원) → 1,500원
    C->>D: + calcPartnerDiscount(5,900원) → 1,500원
    C->>DB: ~ INSERT orders 1행 (할인 3,000원)
    C-->>U: 결제 8,800원
```

## 쓰는 때

- **MUST** `product:design` 이 설계 문서에 넣을 그림을 고르고 그릴 때 읽는다
- **MUST** `product:quick` 이 「설계」 절에 시퀀스를 그릴 때 읽는다
