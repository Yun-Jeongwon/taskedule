import { localized, type Localized } from "./i18n";

export type RequestStatus = "requested" | "accepted";
export type ProjectProgressStatus = "accepted" | "in_progress";

export type TeamMember = {
  id: string;
  name: Localized<string>;
  job: Localized<string>;
  department: Localized<string>;
  roleType: Localized<string>;
  email: string;
  employeeId: string;
};

export type CollaborationRequest = {
  id: string;
  title: Localized<string>;
  department: Localized<string>;
  targetDepartment: Localized<string>;
  status: RequestStatus;
  urgency: "low" | "medium" | "high" | "critical";
  roleTags: string[];
  requestedRole: Localized<string>;
  participantCount: number;
  startDate: string;
  endDate: string;
  description: Localized<string>;
  direction: "sent" | "received";
  assignedMembers?: TeamMember[];
};

export type ActiveProject = {
  id: string;
  title: Localized<string>;
  department: Localized<string>;
  projectRole: Localized<string>;
  participantCount: number;
  startDate: string;
  endDate: string;
  description: Localized<string>;
  progressStatus: ProjectProgressStatus;
};

export type CompletedProject = {
  id: string;
  title: Localized<string>;
  department: Localized<string>;
  projectRole: Localized<string>;
  participantCount: number;
  startDate: string;
  endDate: string;
  description: Localized<string>;
  progressStatus: "completed";
  completedAt: string;
};

export const collaborationRequests: CollaborationRequest[] = [
  {
    id: "1234",
    title: localized("웹사이트 리디자인 지원", "Website Redesign Support"),
    department: localized("엔지니어링", "Engineering"),
    targetDepartment: localized("디자인", "Design"),
    status: "requested",
    urgency: "high",
    roleTags: ["UI/UX", "Frontend"],
    requestedRole: localized("요청자", "Requester"),
    participantCount: 2,
    startDate: "2026-04-15T14:00:00+09:00",
    endDate: "2026-04-21T18:00:00+09:00",
    description: localized(
      "랜딩 페이지와 제품 페이지 개편을 위한 디자인 협업 요청입니다.",
      "A design collaboration request for the landing page and product page redesign.",
    ),
    direction: "sent",
    assignedMembers: [],
  },
  {
    id: "1235",
    title: localized("데이터 분석 요청", "Data Analysis Request"),
    department: localized("프로덕트", "Product"),
    targetDepartment: localized("애널리틱스", "Analytics"),
    status: "accepted",
    urgency: "medium",
    roleTags: ["Data", "SQL"],
    requestedRole: localized("요청자", "Requester"),
    participantCount: 1,
    startDate: "2026-04-12T10:00:00+09:00",
    endDate: "2026-04-18T18:00:00+09:00",
    description: localized(
      "사용자 행동 지표 분석과 리포트 정리가 필요한 요청입니다.",
      "A request for user behavior analysis and reporting support.",
    ),
    direction: "sent",
    assignedMembers: [],
  },
  {
    id: "1236",
    title: localized("마케팅 캠페인 리뷰", "Marketing Campaign Review"),
    department: localized("마케팅", "Marketing"),
    targetDepartment: localized("디자인", "Design"),
    status: "requested",
    urgency: "high",
    roleTags: ["Content", "Brand"],
    requestedRole: localized("협업 담당", "Collaborator"),
    participantCount: 3,
    startDate: "2026-04-17T10:00:00+09:00",
    endDate: "2026-04-24T18:00:00+09:00",
    description: localized(
      "캠페인 디자인 에셋 검토와 시안 피드백 요청입니다.",
      "A request to review campaign design assets and provide creative feedback.",
    ),
    direction: "received",
    assignedMembers: [],
  },
  {
    id: "1237",
    title: localized("보안 점검 지원", "Security Audit Support"),
    department: localized("정보보안", "IT Security"),
    targetDepartment: localized("엔지니어링", "Engineering"),
    status: "accepted",
    urgency: "critical",
    roleTags: ["Security", "Compliance"],
    requestedRole: localized("협업 담당", "Collaborator"),
    participantCount: 2,
    startDate: "2026-04-16T09:00:00+09:00",
    endDate: "2026-04-22T18:00:00+09:00",
    description: localized(
      "점검 체크리스트 작성과 대응 가이드 정리가 필요한 협업입니다.",
      "A collaboration to prepare audit checklists and response guidelines.",
    ),
    direction: "received",
    assignedMembers: [
      {
        id: "m1",
        name: localized("김지수", "Kim Ji-su"),
        job: localized("시니어 디자이너", "Senior Designer"),
        department: localized("디자인", "Design"),
        roleType: localized("PM", "PM"),
        email: "jisoo.kim@company.com",
        employeeId: "1182",
      },
      {
        id: "m2",
        name: localized("박민수", "Park Min-su"),
        job: localized("UX 디자이너", "UX Designer"),
        department: localized("디자인", "Design"),
        roleType: localized("사원", "Employee"),
        email: "minsu.park@company.com",
        employeeId: "2044",
      },
    ],
  },
  {
    id: "1238",
    title: localized("고객 여정 맵 정리 지원", "Customer Journey Mapping Support"),
    department: localized("CX전략", "CX Strategy"),
    targetDepartment: localized("디자인", "Design"),
    status: "requested",
    urgency: "medium",
    roleTags: ["UX", "Workshop"],
    requestedRole: localized("요청자", "Requester"),
    participantCount: 2,
    startDate: "2026-04-20T10:00:00+09:00",
    endDate: "2026-04-26T18:00:00+09:00",
    description: localized(
      "고객 여정 맵 워크숍 준비와 결과물 시각화 지원이 필요합니다.",
      "Support is needed for a customer journey mapping workshop and visualization.",
    ),
    direction: "sent",
    assignedMembers: [],
  },
  {
    id: "1239",
    title: localized("사내 운영 대시보드 개선", "Internal Operations Dashboard Update"),
    department: localized("운영", "Operations"),
    targetDepartment: localized("프론트엔드", "Frontend"),
    status: "accepted",
    urgency: "high",
    roleTags: ["Dashboard", "React"],
    requestedRole: localized("요청자", "Requester"),
    participantCount: 2,
    startDate: "2026-04-18T09:30:00+09:00",
    endDate: "2026-05-01T18:00:00+09:00",
    description: localized(
      "운영팀 KPI 확인용 대시보드 화면을 개선하는 협업 요청입니다.",
      "A collaboration request to improve the operations KPI dashboard.",
    ),
    direction: "sent",
    assignedMembers: [
      {
        id: "m4",
        name: localized("최유진", "Choi Yu-jin"),
        job: localized("프론트엔드 개발자", "Frontend Engineer"),
        department: localized("프론트엔드", "Frontend"),
        roleType: localized("사원", "Employee"),
        email: "yujin.choi@company.com",
        employeeId: "410224",
      },
    ],
  },
  {
    id: "1240",
    title: localized("신규 온보딩 페이지 카피 검수", "Onboarding Page Copy Review"),
    department: localized("브랜드", "Brand"),
    targetDepartment: localized("콘텐츠", "Content"),
    status: "requested",
    urgency: "low",
    roleTags: ["Copy", "Review"],
    requestedRole: localized("협업 담당", "Collaborator"),
    participantCount: 1,
    startDate: "2026-04-21T11:00:00+09:00",
    endDate: "2026-04-23T18:00:00+09:00",
    description: localized(
      "신규 온보딩 페이지 문안 검수와 톤앤매너 조정 요청입니다.",
      "A request to review and refine copy for the new onboarding page.",
    ),
    direction: "received",
    assignedMembers: [],
  },
  {
    id: "1241",
    title: localized("AI 기능 소개 영상 제작", "AI Feature Video Production"),
    department: localized("마케팅", "Marketing"),
    targetDepartment: localized("브랜드 스튜디오", "Brand Studio"),
    status: "requested",
    urgency: "high",
    roleTags: ["Video", "Motion"],
    requestedRole: localized("협업 담당", "Collaborator"),
    participantCount: 2,
    startDate: "2026-04-25T13:00:00+09:00",
    endDate: "2026-05-04T18:00:00+09:00",
    description: localized(
      "AI 기능 런칭용 소개 영상 기획과 편집 협업 요청입니다.",
      "A collaboration request for launch video planning and editing.",
    ),
    direction: "received",
    assignedMembers: [],
  },
  {
    id: "1242",
    title: localized("검색 UX 개선 리뷰", "Search UX Improvement Review"),
    department: localized("프로덕트", "Product"),
    targetDepartment: localized("디자인", "Design"),
    status: "requested",
    urgency: "medium",
    roleTags: ["UX", "Prototype"],
    requestedRole: localized("협업 담당", "Collaborator"),
    participantCount: 2,
    startDate: "2026-04-28T10:00:00+09:00",
    endDate: "2026-05-02T18:00:00+09:00",
    description: localized(
      "검색 결과 화면 UX 개선안 리뷰와 프로토타입 피드백 요청입니다.",
      "A request to review the search results UX improvements and prototype feedback.",
    ),
    direction: "received",
    assignedMembers: [],
  },
];

export const activeProjects: ActiveProject[] = [
  {
    id: "1235",
    title: localized("데이터 분석 요청", "Data Analysis Request"),
    department: localized("애널리틱스", "Analytics"),
    projectRole: localized("데이터 분석가", "Data Analyst"),
    participantCount: 1,
    startDate: "2026-04-12",
    endDate: "2026-04-18",
    description: localized(
      "사용자 행동 지표 분석과 리포트 정리를 진행중인 프로젝트입니다.",
      "An active project for user behavior analysis and reporting.",
    ),
    progressStatus: "in_progress",
  },
  {
    id: "1237",
    title: localized("보안 점검 지원", "Security Audit Support"),
    department: localized("정보보안", "IT Security"),
    projectRole: localized("보안 검토 담당", "Security Reviewer"),
    participantCount: 2,
    startDate: "2026-04-16",
    endDate: "2026-04-22",
    description: localized(
      "보안 점검 체크리스트와 대응 가이드를 진행중인 프로젝트입니다.",
      "An active project focused on security audit checklists and response guidance.",
    ),
    progressStatus: "accepted",
  },
  {
    id: "1239",
    title: localized("사내 운영 대시보드 개선", "Internal Operations Dashboard Update"),
    department: localized("프론트엔드", "Frontend"),
    projectRole: localized("프론트엔드 개발자", "Frontend Engineer"),
    participantCount: 1,
    startDate: "2026-04-18",
    endDate: "2026-05-01",
    description: localized(
      "운영 KPI 대시보드 개편을 준비중인 프로젝트입니다.",
      "A project preparing an update to the operations KPI dashboard.",
    ),
    progressStatus: "accepted",
  },
];

export const completedProjects: CompletedProject[] = [
  {
    id: "1230",
    title: localized("모바일 앱 보안 검토", "Mobile App Security Review"),
    department: localized("정보보안", "IT Security"),
    projectRole: localized("협업 담당", "Collaborator"),
    participantCount: 2,
    startDate: "2026-03-20",
    endDate: "2026-04-05",
    description: localized(
      "모바일 앱 릴리스 전 보안 점검을 마친 완료 프로젝트입니다.",
      "A completed pre-release mobile app security review project.",
    ),
    progressStatus: "completed",
    completedAt: "2026-04-05T18:00:00+09:00",
  },
  {
    id: "1225",
    title: localized("1분기 마케팅 분석", "Q1 Marketing Analytics"),
    department: localized("마케팅", "Marketing"),
    projectRole: localized("요청자", "Requester"),
    participantCount: 1,
    startDate: "2026-03-10",
    endDate: "2026-03-28",
    description: localized(
      "1분기 캠페인 성과 리포트를 완료한 조회 전용 히스토리 항목입니다.",
      "A read-only history entry for the completed Q1 campaign performance report.",
    ),
    progressStatus: "completed",
    completedAt: "2026-03-28T17:00:00+09:00",
  },
];

export const getSentRequests = () =>
  collaborationRequests.filter((request) => request.direction === "sent");

export const getReceivedRequests = () =>
  collaborationRequests.filter((request) => request.direction === "received");

export const getActiveProjects = () => activeProjects;

export const getCompletedProjects = () => completedProjects;

export const getRequestById = (id: string) =>
  collaborationRequests.find((request) => request.id === id);

export const getActiveProjectById = (id: string) =>
  activeProjects.find((project) => project.id === id);

export const getCompletedProjectById = (id: string) =>
  completedProjects.find((project) => project.id === id);

export const sortRequests = (requests: CollaborationRequest[]) =>
  [...requests].sort((a, b) => {
    const statusWeight = (status: RequestStatus) => (status === "requested" ? 0 : 1);
    const statusDiff = statusWeight(a.status) - statusWeight(b.status);
    if (statusDiff !== 0) return statusDiff;
    return a.endDate.localeCompare(b.endDate);
  });
