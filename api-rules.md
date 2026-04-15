# taSKedule API Rules

이 문서는 `public/openapi.yaml`을 보완하는 구현 규칙 문서입니다.  
OpenAPI가 엔드포인트 계약을 정의한다면, 이 문서는 권한 정책, 상태 전이, 사용자 컨텍스트 필터링, 날짜 처리 원칙을 명확히 합니다.

## 인증 원칙

- 로그인 성공 후 클라이언트는 `Authorization: Bearer <accessToken>` 헤더를 기본으로 사용합니다.
- 배포 정책에 따라 `HttpOnly` 세션 쿠키 또는 refresh token 쿠키를 병행할 수 있습니다.
- 서버는 항상 인증 컨텍스트에서 아래를 해석합니다.
  - `userId`
  - `role`
  - `department`
  - PM의 경우 관리 부서/팀 범위
- 클라이언트가 쿼리나 바디로 보내는 사용자 식별자는 접근 제어 판단에 사용하지 않습니다.

### 인증/세션 운영 메모

- 현재 계약에서 고정된 것은 아래 두 가지입니다.
  - access token은 `Authorization` 헤더의 Bearer 토큰으로 전달됩니다.
  - refresh token은 요청 바디 또는 `HttpOnly` 쿠키 기반으로 운용할 수 있습니다.
- `rememberLogin`은 로그인 지속 여부를 나타내는 입력값으로 존재하지만, 정확히 어떤 만료 시간으로 이어지는지는 현재 명세에 고정하지 않았습니다.
- access token 만료 시간, refresh token 만료 시간, 전체 기기 로그아웃 여부, `SameSite` 정책 같은 운영 값은 배포 정책에서 최종 확정해야 합니다.
- 따라서 이번 문서에서는 인증 방식과 사용자 컨텍스트 해석 규칙만 계약으로 고정하고, 세션 TTL 자체는 운영 설정값으로 둡니다.

## 사용자 컨텍스트 필터링

### `/requests`

- 로그인 사용자가 생성한 요청만 반환합니다.
- 관리자는 필요 시 전체 범위 조회용 별도 확장 API를 둘 수 있으나, 현재 기본 명세는 내 요청 기준입니다.

### `/received`

- 로그인 사용자의 부서 또는 PM 관리 범위에 들어온 요청만 반환합니다.
- 관리자는 조직 전체 범위 접근이 가능합니다.

### `/dashboard/summary`

- 사원/PM은 본인 기준 데이터만 반환합니다.
- 관리자 전사 요약은 `/dashboard/admin-summary`에서 반환합니다.

### `/projects`

- 기본값은 로그인 사용자에게 배정된 프로젝트만 반환합니다.
- 관리자는 `scope=all`로 전체 프로젝트 조회가 가능합니다.

### `/history`

- 사원/PM은 본인에게 보이는 완료 프로젝트만 조회합니다.
- 관리자는 전체 완료 이력을 조회할 수 있습니다.

### `/notifications`

- 현재 로그인 사용자 본인의 알림만 반환합니다.

## 권한 정책

### 권한 매트릭스

| API / Action | 사원 (`employee`) | PM (`pm`) | 관리자 (`admin`) | Notes |
| --- | --- | --- | --- | --- |
| `GET /dashboard/summary` | 가능 | 가능 | 가능 | 관리자 전사 요약은 별도 API 사용 |
| `GET /dashboard/admin-summary` | 불가 | 불가 | 가능 | 관리자 전용 |
| `GET /requests` | 가능 | 가능 | 가능 | 기본은 로그인 사용자 생성 요청 기준 |
| `POST /requests` | 가능 | 가능 | 가능 | 요청 생성 가능 |
| `GET /requests/{requestId}` | 가능 | 가능 | 가능 | 접근 가능한 요청만 |
| `PATCH /requests/{requestId}` | 가능 | 가능 | 가능 | 요청 소유자 또는 관리자 범위에서만 |
| `DELETE /requests/{requestId}` | 가능 | 가능 | 가능 | `requested` 상태에서만 |
| `GET /received` | 가능 | 가능 | 가능 | 부서/관리 범위 기준, 관리자는 전체 가능 |
| `GET /received/{requestId}` | 가능 | 가능 | 가능 | 부서/관리 범위 기준 |
| `POST /received/{requestId}/accept` | 불가 | 가능 | 불가 | PM만 가능 |
| `GET /requests/{requestId}/comments` | 가능 | 가능 | 가능 | 접근 가능한 요청 기준 |
| `POST /requests/{requestId}/comments` | 가능 | 가능 | 가능 | 접근 가능한 요청 기준 |
| `GET /projects` | 가능 | 가능 | 가능 | 관리자는 `scope=all` 가능 |
| `GET /projects/{projectId}` | 가능 | 가능 | 가능 | 접근 가능한 프로젝트 기준 |
| `GET /projects/{projectId}/notes` | 가능 | 가능 | 가능 | 접근 가능한 프로젝트 기준 |
| `POST /projects/{projectId}/notes` | 불가 | 가능 | 가능 | 실무상 PM/관리자 중심으로 허용 |
| `POST /projects/{projectId}/complete` | 불가 | 가능 | 가능 | 권한 있는 사용자만 가능 |
| `GET /history` | 가능 | 가능 | 가능 | 관리자는 전체, 나머지는 본인 범위 |
| `GET /history/{projectId}` | 가능 | 가능 | 가능 | 본인 범위 또는 관리자 범위 |
| `GET /calendar` | 가능 | 가능 | 가능 | 사용자 스코프 기준, 관리자는 정책상 전체 가능 가능 |
| `GET /notifications` | 가능 | 가능 | 가능 | 본인 알림만 |
| `GET /users` | 불가 | 불가 | 가능 | 관리자 전용 |
| `POST /users` | 불가 | 불가 | 가능 | 관리자 전용 |
| `PATCH /users/{userId}` | 불가 | 불가 | 가능 | 관리자 전용 |
| `DELETE /users/{userId}` | 불가 | 불가 | 가능 | 관리자 전용 |

### 사원 (`employee`)

- 요청 생성 가능
- 보낸 요청 조회/수정/삭제 가능
- 받은 요청 조회 가능
- 댓글 작성 가능
- 프로젝트 조회 가능
- 프로젝트 완료 처리 불가
- 사용자 관리 불가
- 받은 요청 수락 불가

### PM (`pm`)

- 사원 권한 포함
- 받은 요청 수락 가능
- 팀원 배정 가능
- 부서/관리 범위의 요청 조회 가능
- 프로젝트 완료 처리 가능
- 사용자 관리 불가

### 관리자 (`admin`)

- 전사 대시보드 조회 가능
- 전체 프로젝트/히스토리 조회 가능
- 사용자 관리 가능
- `employee`, `pm` 계정 생성/수정/삭제 가능
- 일반 실무 요청 흐름의 주체가 아니라 운영/감사 관점 조회 중심

### 구현/테스트 우선 확인용 권한 차이 표

| Endpoint | 사원 (`employee`) | PM (`pm`) | 관리자 (`admin`) | 체크 포인트 |
| --- | --- | --- | --- | --- |
| `GET /dashboard/admin-summary` | `403` | `403` | `200` | 관리자 전용 전사 요약 |
| `GET /users` | `403` | `403` | `200` | 사용자 관리 목록 |
| `POST /users` | `403` | `403` | `201` | 사용자 생성 |
| `PATCH /users/{userId}` | `403` | `403` | `200` | 사용자 수정 |
| `DELETE /users/{userId}` | `403` | `403` | `204` | 사용자 삭제 |
| `POST /received/{requestId}/accept` | `403` | `200` or validation error | `403` | PM만 수락 가능 |

## 상태 전이 규칙

### 상태 전이 표

| Domain | Current State | Trigger / Condition | Next State | Notes |
| --- | --- | --- | --- | --- |
| `CollaborationRequest.status` | `requested` | PM accepted request with valid assigned members | `accepted` | Request stays separate from completion history |
| `CollaborationRequest.status` | `accepted` | no valid transition back | not allowed | `accepted -> requested` is not allowed |
| `Project.progressStatus` | `accepted` | current date reaches start date | `in_progress` | Automatic time-based transition |
| `Project.progressStatus` | `in_progress` | authorized completion action | `completed` | Stored in completed project/history resource |
| `CompletedProject.progressStatus` | `completed` | terminal state | `completed` | Read-only history state |

### CollaborationRequest.status

- `requested -> accepted`
- `accepted` 상태의 요청은 다시 `requested`로 되돌리지 않습니다.
- 완료 여부는 요청 상태로 표현하지 않고 프로젝트 히스토리로 관리합니다.

### Project.progressStatus

- `accepted -> in_progress -> completed`
- `accepted`: 수락은 되었지만 아직 시작일 전
- `in_progress`: 현재 날짜가 시작일 이상, 종료일 이하

### CompletedProject.progressStatus

- 항상 `completed`

## 삭제/수락/완료 규칙

### 액션별 전이 규칙 표

| Action | Allowed When | Success Result | Typical Failure |
| --- | --- | --- | --- |
| `deleteRequest` | request owner and `request.status == requested` | request removed | `403`, `404`, `409` |
| `updateRequest` | request owner and `request.status == requested` | request updated | `403`, `404`, `409`, `422` |
| `acceptRequest` | PM user, `request.status == requested`, `assignedMembers >= 1` | request becomes `accepted`, project created/updated | `400`, `403`, `404`, `409`, `422` |
| `completeProject` | authorized user and active project exists | project moved to history | `403`, `404`, `409` |

### 요청 삭제

- 요청자는 본인이 생성한 요청만 삭제할 수 있습니다.
- `requested` 상태일 때만 삭제 가능합니다.
- 이미 `accepted` 상태이면 `409 Conflict`

### 받은 요청 수락

- PM만 가능
- `assignedMembers`가 1명 이상 있어야 함
- 이미 수락된 요청이면 `409 Conflict`
- 날짜 역전 등 유효성 실패 시 `422 Unprocessable Entity`

### 프로젝트 완료

- 권한 있는 사용자만 가능
- 이미 완료된 프로젝트를 다시 완료 처리하면 `409 Conflict`

## 날짜/시간 원칙

- Request의 `startDate`, `endDate`는 `date-time` ISO 8601 형식을 사용합니다.
- Project / History의 `startDate`, `endDate`는 날짜 중심 `date` 형식을 사용합니다.
- 서버 저장 기준은 UTC를 권장합니다.
- 클라이언트 표시 시간대는 사용자 로컬 또는 서비스 정책 시간대(현재는 `Asia/Seoul`)로 처리합니다.
- `durationDays`는 요청 바디로 받지 않고 서버/클라이언트가 `endDate - startDate`로 계산합니다.

## 필드 검증 규칙

### 핵심 검증 표

| Field | Rule |
| --- | --- |
| `title` | 최소 1자, 최대 200자 |
| `description` | 최소 1자, 최대 5000자 |
| `participantCount` | 최소 1명, 최대 50명 |
| `roleTags` | 최소 1개, 최대 10개, 각 태그는 1자 이상 50자 이하 |
| `startDate`, `endDate` | ISO 8601 `date-time`, 반드시 `startDate < endDate` |
| `department` | 최소 1자, 최대 100자 |
| `job` | 최소 1자, 최대 100자 |
| `employeeId` | 영문/숫자/하이픈 허용, 4자 이상 20자 이하 |
| `email` | 유효한 이메일 형식, 최대 255자 |
| `comment.text` | 최소 1자, 최대 1000자 |

### 요청 스키마별 적용 포인트

- `CreateRequestRequest`, `UpdateRequestRequest`
  - `title`, `description`, `department`, `roleTags`, `participantCount`, `startDate`, `endDate` 검증이 중요합니다.
- `CreateUserRequest`
  - `name`, `email`, `department`, `job`, `employeeId`, `role` 검증이 중요합니다.
- `CreateCommentRequest`
  - `text` 길이 제한과 빈 문자열 금지가 중요합니다.

### 추가 메모

- `requestedRole`은 현재 요청 생성 입력값이 아니라 request 응답/도메인 필드입니다.
- 따라서 `requestedRole`의 자유입력 여부를 `CreateRequestRequest`에서 검증하기보다는, 서버가 허용 enum(`requester`, `collaborator`)으로 관리하는 편이 자연스럽습니다.

## 공통 오류 규칙

- `400 Bad Request`: 필수값 누락, 잘못된 payload 구조
- `401 Unauthorized`: 토큰 없음, 로그인 안 됨, 세션 만료
- `403 Forbidden`: 권한 부족
- `404 Not Found`: `requestId`, `projectId`, `userId` 없음
- `409 Conflict`: 이미 수락됨, 이미 완료됨, 허용되지 않는 상태 전이
- `422 Unprocessable Entity`: 날짜 역전, participantCount 0 등 의미 검증 실패

## 알림 생성 규칙

- 요청 생성 시 대상 부서/관리 범위 사용자에게 알림
- 요청 댓글 작성 시 동일 요청을 볼 수 있는 관련 사용자에게 알림
- 요청 수락 시 배정 인원에게 알림
- 프로젝트 완료 시 요청자 또는 관련 사용자에게 알림
- 알림은 사용자별로 저장되며 읽음 상태를 별도로 관리할 수 있습니다

## 페이지네이션 원칙

- 목록 API는 아래 구조를 공통으로 사용합니다.
  - `page`
  - `pageSize`
  - `totalItems`
  - `totalPages`
- 기본값
  - `page = 1`
  - `pageSize = 10`
  - `max pageSize = 100`
- 예외
  - `/users`는 관리자 UI 가독성을 위해 기본 `pageSize = 5`
- 기본 정렬이 있다면 엔드포인트 설명에 명시합니다.

### 정렬 정책

- 현재 목록 API는 `sortBy`, `sortOrder` 같은 명시적 정렬 파라미터를 지원하지 않습니다.
- 대신 각 목록 API는 고정된 기본 정렬 정책을 따릅니다.
- 구현 시 서버는 아래 기본 정렬을 적용하고, 클라이언트도 동일한 순서를 기대합니다.

### 목록 API 기본 정렬

| API | Default Sort |
| --- | --- |
| `/requests` | `status ASC`, `endDate ASC` |
| `/received` | `status ASC`, `endDate ASC` |
| `/projects` | `startDate ASC` |
| `/history` | `completedAt DESC` |
| `/notifications` | `createdAt DESC` |
| `/users` | `name ASC` |

## 공통 응답 규칙

- 목록 API는 결과가 비어 있어도 `items: []`와 `pagination` 객체를 함께 반환합니다.
- 단건 조회 API에서 `requestId`, `projectId`, `userId`가 존재하지 않으면 `404 Not Found`를 반환합니다.
- 현재 정책은 권한 부족과 리소스 부재를 구분합니다.
  - 인증 실패: `401`
  - 권한 부족: `403`
  - 리소스 없음: `404`
- 현재 `ErrorResponse` 계약은 `code`, `message` 중심의 단순 구조입니다.
- `fieldErrors`, `details` 같은 폼 단위 세부 오류 구조는 아직 현재 명세에 고정하지 않았습니다.

## 댓글 / 프로젝트 노트 정책

- 요청 댓글은 공통 자원이며 `/requests/{requestId}/comments`만 사용합니다.
- 별도의 `/received/{requestId}/comments`는 두지 않습니다.
- 현재 계약에서 지원하는 댓글 동작은 조회와 생성만입니다.
  - 댓글 수정: 미지원
  - 댓글 삭제: 미지원
- 현재 계약에서 지원하는 프로젝트 노트 동작은 조회와 생성만입니다.
  - 프로젝트 노트 수정: 미지원
  - 프로젝트 노트 삭제: 미지원
- soft delete 규칙은 현재 명세에 포함하지 않습니다.
- 댓글/노트 작성자 정보는 클라이언트가 최종 확정하지 않고, 서버가 인증 토큰 기준으로 채웁니다.
- 정렬 기준은 생성 시각 오름차순을 기본으로 둡니다.

## Request -> Project 전환 규칙

- `/received/{requestId}/accept`는 request를 project로 전환하는 핵심 API입니다.
- 수락 성공 시 아래 규칙을 적용합니다.
  - `CollaborationRequest.status`: `requested -> accepted`
  - `Project` 리소스 생성
  - 배정 인원은 request 수락 시점의 assignment 결과를 project 참여 인원으로 이어받습니다.
- project로 이어지는 대표 필드는 아래와 같습니다.
  - `title`
  - `description`
  - `participantCount`
  - `startDate`
  - `endDate`
  - `requestId`
- `projectRole`은 project 문맥의 역할 필드이며, request의 협업 문맥을 project 표현에 맞게 옮긴 값으로 봅니다.
- `Project.progressStatus` 판단은 데이터 기반입니다.
  - `today < startDate` 이면 `accepted`
  - `startDate <= today <= endDate` 이면 `in_progress`
- 완료 이후 데이터는 `completed_projects` 히스토리 자원으로 분리해 관리합니다.

## 캘린더 계산 규칙

- `/calendar`의 `month`는 `YYYY-MM` 형식이며, 현재 서비스 정책 시간대는 `Asia/Seoul`입니다.
- 월간 캘린더에는 해당 월과 하루라도 겹치는 이벤트를 포함합니다.
- 이벤트가 월 경계를 넘는 경우에도 포함하되, 월 화면에서는 해당 월 범위에 맞춰 bar를 잘라서 표시합니다.
- 여러 날짜에 걸친 일정은 `displayType = multi_day_bar`로 해석합니다.
- multi-day event는 시작일 셀에서 시작해 종료일 셀까지 이어진 막대로 렌더링합니다.
- 중간 날짜 셀은 연속 bar만 표시하고, 제목은 시작일 셀에만 표시합니다.
- `time` 표시는 단일일정 또는 보조 정보용 문자열로 사용할 수 있으며, 월간 multi-day bar의 연속 여부는 `startDate`, `endDate` 기준으로 계산합니다.

## ERD / 스키마 매핑 메모

- DB 설계 기준 문서는 [schema.dbml](/Users/jeongwon/Desktop/SKALA/webServiceMini/Wireframe/schema.dbml)입니다.
- 현재 핵심 매핑은 아래처럼 고정되어 있습니다.
  - `CollaborationRequest` ↔ `collaboration_requests`
  - `RequestComment` ↔ `collaboration_request_comments`
  - request role tags ↔ `collaboration_request_role_tags`
  - request assignments ↔ `collaboration_request_assignments`
  - `Project` ↔ `active_projects`
  - `ProjectNote` ↔ `project_notes`
  - `CompletedProject` ↔ `completed_projects`
  - `Notification` ↔ `notifications`
  - 인증 refresh token ↔ `refresh_tokens`
- enum은 DBML에 정의된 별도 enum 타입 기준으로 저장합니다.
- audit 컬럼은 주요 테이블에 `created_at`, `updated_at` 또는 도메인에 맞는 시각 컬럼(`completed_at`, `assigned_at`)으로 분리합니다.
- soft delete 컬럼은 현재 DBML에 포함하지 않습니다.
