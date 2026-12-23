# eaglebot-database
EagleBot을 위한 database 접근 패키지
---

[EagleBot](https://github.com/Team-Eagle-d/EagleBot)을 위한 종속 패키지입니다.

# Features
가장 공통적인 스키마 마이그레이션 코드와 타입, 그리고 레포지토리를 기본적으로 제공합니다.

## DB Client Creator
DB로 접근하기 위한 ORM/쿼리 빌더의 클라이언트를 생성합니다.
아직 interface를 통한 DIP는 고려하지 않았습니다.

## Repository Pattern
클라이언트 추상화 및 종속성 분리를 위하여 Repository 패턴을 지원합니다.
[여기](./src/repository/)를 통해 접근할 수 있습니다.

# Development
## Requirements
- Bun
- PostgreSQL

## Set up
```Bash
git clone https://github.com/Team-Eagle-d/eaglebot-database.git
cd eaglebot-database
bun ci
```
으로 레포지토리를 초기화하여 개발할 수 있습니다.