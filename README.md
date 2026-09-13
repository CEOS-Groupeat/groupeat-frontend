# Groupeat — 단체 주문의 고민이 끝나는 곳

> 행사·모임 단체음식 주문 서비스
> CEOS 23기 프로젝트 (2026.05.04 ~ 2026.08.01)

<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/React_Query-FF4154?style=flat-square&logo=reactquery&logoColor=white" />
  <img src="https://img.shields.io/badge/Zustand-4B3B2A?style=flat-square" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white" />
</p>

**배포**
[배포 URL](https://www.groupeat.co.kr/login)

<br>

## 문제 정의

세미나, 워크샵, 동아리 행사, 네트워킹 파티 등 수십 명이 모이는 행사에는 대부분 단체 주문이 필요하고, 행사 주최측은 단체주문 식당을 선정해야 합니다.
이때 주최자가 실제로 거치는 과정은 이렇습니다.

```
조건에 맞는 가게를 찾아 여러 플랫폼을 돌아다님
  → 단체 주문이 가능한지 일일이 전화로 확인
  → 가격과 구성을 하나씩 비교
  → 행사 장소까지 배송이 되는지 다시 확인
  → 음식 하나 정하는 데 반나절이 사라짐
```

가게 입장에서도 사정은 다르지 않습니다.
단체 주문은 객단가가 높지만, **장기적으로 단체 주문 손님을 확보하는 것은 가게 입장에서는 불가능합니다.**

따라서 Groupeat은 이들을 연결합니다.
주최자는 인원·예산·카테고리만 입력하면 맞춤 가게 리스트를 받고, 가게는 찾아오기 어려웠던 단체 주문 고객을 확보합니다.

<br>

## 서비스 구조

**고객 (행사 주최자)**
조건 입력 → 맞춤 가게 리스트 제안 → 주문 확정 → 픽업 or 행사 장소로 배송

**사업자 (가게)**
사업자 등록 및 진위 확인 → 메뉴·단체 구성 등록 → 주문 접수 → 대시보드에서 매출 흐름 추적

<br>

## 스크린샷

  <p>
    <img width="240" alt="고객 홈 페이지" src="https://github.com/user-attachments/assets/0b7c22f3-d102-42a0-8b57-7a7853209ac2" />
    <img width="240" alt="가게 상세 페이지" src="https://github.com/user-attachments/assets/b4865163-ca94-44f1-8f13-a08e31356c69" />
    <img width="240" alt="사장님 홈 페이지" src="https://github.com/user-attachments/assets/289c1b24-2294-49e4-8722-22c04356e59d" />
  </p>

<br>

## 기술 스택

| 영역 | 스택 |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| 서버 상태 | React Query |
| 클라이언트 상태 | Zustand |
| 스타일 | Tailwind CSS |
| 타입 생성 | openapi-typescript |
| 패키지 관리 | pnpm |
| CI / 코드 리뷰 | GitHub Actions, CodeRabbit |
| 배포 | Vercel |

<br>

## 개발 방식

### 명세를 단일 기준으로 생성

API 명세에서 타입을 자동 생성해, 명세와 코드의 불일치가 컴파일 단계에서 드러나도록 했습니다.

```bash
pnpm typegen   # Swagger → src/types/schema.d.ts
```

- 생성된 `schema.d.ts`는 **직접 수정하지 않습니다.** 명세가 바뀌면 재생성합니다.
- 응답 타입은 `api.ts`에서 필요한 단위로 분리해 export합니다. 중첩 구조는 계층별로 나눠 정의합니다.

### 검증을 자동화하고, 최종 검증을 해야 하는 부분 축소

타입 검증은 형태만 보장할 뿐 **런타임 값과 비즈니스 로직은 잡지 못합니다.**
그래서 반복해서 어긋나기 쉬운 지점을 `.coderabbit.yaml`에 프로젝트 규칙으로 명시하고, PR 단위 자동 리뷰를 받습니다.

| 검증 항목 | 대상 |
|---|---|
| React Hooks | 의존성 배열 누락 |
| App Router | Server / Client 컴포넌트 분리, 불필요한 `'use client'` |
| TypeScript | `any` 사용 금지, 명시적 타입 정의 |
| Zustand | 불필요한 리렌더를 유발하는 상태 관리 패턴 |
| 유지보수성 | 과도하게 길거나 복잡한 함수 |
| 예외 처리 | 비정상 입력 · 엣지 케이스에 대한 try-catch, 폼 검증, 폴백 UI |

### 공통 컴포넌트 컨벤션

디자인 시스템의 반복 요소는 CSS가 아니라 컴포넌트 파일로 관리합니다.

- 네이밍은 디자이너가 정한 이름을 따릅니다 (`Button Default` → `DefaultButton`)
- 크기·색상 변형은 Props로 받아 처리합니다
- **작은 단위(`ui/`)는 자기 자신의 정렬과 크기만 책임집니다.** 외부 여백(`mt`, `mb`)이나 절대 위치는 포함하지 않고, 상위 영역이 배치를 결정합니다

<br>

## 인증 / 인가

주문과 마이페이지는 로그인이 필요한 영역입니다.
클라이언트에서 화면을 가리는 방식 대신, **요청 단계에서 차단**하도록 `proxy.ts`에 접근 제어를 두었습니다.

- HTTPOnly 쿠키의 `ACCESS_TOKEN` 유무로 보호 라우트 접근을 판단
- 미인증 상태로 `/mypage`, `/order` 진입 시 리다이렉트
- `proxy`에 등록되지 않은 경로에서의 API 요청은 차단

사업자 가입에는 사업자등록번호 입력과 진위 확인 절차가 포함됩니다.

<br>

## 프로젝트 구조

```
src/
  app/          라우트 및 페이지 (App Router)
  components/   공용 UI 컴포넌트
  hooks/        커스텀 훅
  store/        Zustand 전역 상태
  types/        API 명세 기반 생성 타입 (schema.d.ts)
  lib/          유틸리티
  proxy.ts      라우트 접근 제어
```

<br>

## 규모

| 항목 | 수치 |
|---|---|
| 연동 API 엔드포인트 | 77개 |
| 구현 페이지 | 37개 |
| 프론트엔드 개발 인원 | 2명 |
