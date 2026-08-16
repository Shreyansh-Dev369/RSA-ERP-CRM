# Core ER diagram

```mermaid
erDiagram
  USER ||--o| STUDENT : owns
  USER ||--o| EMPLOYEE : owns
  USER ||--o{ LEAD : counsels
  COURSE ||--o{ BATCH : contains
  COURSE ||--o{ STUDENT : enrols
  BATCH ||--o{ STUDENT : groups
  USER ||--o{ BATCH : teaches
  LEAD o|--o| STUDENT : converts_to
  STUDENT ||--o{ FEE_INVOICE : receives
  FEE_INVOICE ||--o{ PAYMENT : settles
```
