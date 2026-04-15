import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  activeProjects as initialActiveProjects,
  collaborationRequests as initialRequests,
  completedProjects as initialCompletedProjects,
  type ActiveProject,
  type CollaborationRequest,
  type CompletedProject,
  type TeamMember,
} from "./mockData";
import { localized, type Localized } from "./i18n";

const STORAGE_KEY = "taskedule-app-state-v2";

export type DiscussionComment = {
  id: string;
  author: Localized<string>;
  dept?: Localized<string>;
  job?: Localized<string>;
  roleType?: Localized<string>;
  email?: string;
  employeeId?: string;
  text: Localized<string>;
  time: Localized<string>;
};

export type ProjectNote = {
  id: string;
  author: Localized<string>;
  time: Localized<string>;
  note: Localized<string>;
};

export type AppNotification = {
  id: string;
  text: Localized<string>;
  time: Localized<string>;
  createdAt: string;
  to: string;
};

export type ManagedUser = {
  id: string;
  name: Localized<string>;
  email: string;
  departmentJob: Localized<string>;
  employeeId: string;
  role: "employee" | "pm";
  status: "active" | "invited";
};

export type RequestFormValues = {
  title: string;
  description: string;
  department: string;
  urgency: "low" | "medium" | "high" | "critical";
  roleTags: string[];
  participantCount: number;
  startDate: string;
  endDate: string;
};

type AppStateValue = {
  requests: CollaborationRequest[];
  activeProjects: ActiveProject[];
  completedProjects: CompletedProject[];
  notifications: AppNotification[];
  users: ManagedUser[];
  requestComments: Record<string, DiscussionComment[]>;
  projectNotes: Record<string, ProjectNote[]>;
  sentRequests: CollaborationRequest[];
  receivedRequests: CollaborationRequest[];
  getRequestById: (id: string) => CollaborationRequest | undefined;
  getActiveProjectById: (id: string) => ActiveProject | undefined;
  getCompletedProjectById: (id: string) => CompletedProject | undefined;
  addUser: (user: {
    name: string;
    email: string;
    department: string;
    job: string;
    employeeId: string;
    role: "employee" | "pm";
  }) => void;
  updateUser: (id: string, user: {
    name: string;
    email: string;
    department: string;
    job: string;
    employeeId: string;
    role: "employee" | "pm";
  }) => void;
  deleteUser: (id: string) => void;
  createRequest: (values: RequestFormValues) => string;
  updateRequest: (id: string, values: RequestFormValues) => void;
  deleteRequest: (id: string) => void;
  addRequestComment: (id: string, text: string, role: "employee" | "pm" | "admin") => void;
  acceptRequest: (id: string, members: TeamMember[]) => void;
  completeProject: (id: string) => void;
  addProjectNote: (id: string, text: string) => void;
};

type StoredState = {
  requests: CollaborationRequest[];
  activeProjects: ActiveProject[];
  completedProjects: CompletedProject[];
  notifications: AppNotification[];
  users: ManagedUser[];
  requestComments: Record<string, DiscussionComment[]>;
  projectNotes: Record<string, ProjectNote[]>;
};

const AppStateContext = createContext<AppStateValue | null>(null);

function cloneRequest(request: CollaborationRequest): CollaborationRequest {
  return {
    ...request,
    title: { ...request.title },
    department: { ...request.department },
    targetDepartment: { ...request.targetDepartment },
    requestedRole: { ...request.requestedRole },
    roleTags: [...request.roleTags],
    description: { ...request.description },
    assignedMembers: request.assignedMembers?.map((member) => ({
      ...member,
      name: { ...member.name },
      job: { ...member.job },
      department: { ...member.department },
      roleType: { ...member.roleType },
    })),
  };
}

function cloneActiveProject(project: ActiveProject): ActiveProject {
  return {
    ...project,
    title: { ...project.title },
    department: { ...project.department },
    projectRole: { ...project.projectRole },
    description: { ...project.description },
  };
}

function cloneCompletedProject(project: CompletedProject): CompletedProject {
  return {
    ...project,
    title: { ...project.title },
    department: { ...project.department },
    projectRole: { ...project.projectRole },
    description: { ...project.description },
  };
}

function localizeInput(value: string) {
  return localized(value, value);
}

function createInitialComments(): Record<string, DiscussionComment[]> {
  return {
    "1234": [
      {
        id: "1234-1",
        author: localized("김지수", "Kim Ji-su"),
        dept: localized("디자인", "Design"),
        job: localized("시니어 디자이너", "Senior Designer"),
        roleType: localized("PM", "PM"),
        email: "jisoo.kim@company.com",
        employeeId: "1182",
        time: localized("2시간 전", "2 hours ago"),
        text: localized(
          "화요일 오후 2시 시작으로 보면 전체 일정이 무리 없을 것 같습니다.",
          "Starting on Tuesday at 2 PM should work for the full schedule.",
        ),
      },
      {
        id: "1234-2",
        author: localized("홍길동", "Hong Gil-dong"),
        dept: localized("AI서비스 1팀", "AI Service Team 1"),
        job: localized("UX디자이너", "UX Designer"),
        roleType: localized("사원", "Employee"),
        email: "gildong.hong@company.com",
        employeeId: "260124",
        time: localized("1시간 전", "1 hour ago"),
        text: localized(
          "좋습니다. 기간은 4월 15일부터 4월 21일까지로 맞추겠습니다.",
          "Sounds good. I'll set the duration from April 15 to April 21.",
        ),
      },
    ],
    "1236": [
      {
        id: "1236-1",
        author: localized("홍길동", "Hong Gil-dong"),
        dept: localized("AI서비스 1팀", "AI Service Team 1"),
        job: localized("UX디자이너", "UX Designer"),
        roleType: localized("사원", "Employee"),
        email: "gildong.hong@company.com",
        employeeId: "260124",
        time: localized("20분 전", "20 min ago"),
        text: localized(
          "최종 일정과 참여 범위를 확인 부탁드립니다.",
          "Please review the final schedule and scope.",
        ),
      },
      {
        id: "1236-2",
        author: localized("김지수", "Kim Ji-su"),
        dept: localized("디자인", "Design"),
        job: localized("시니어 디자이너", "Senior Designer"),
        roleType: localized("PM", "PM"),
        email: "jisoo.kim@company.com",
        employeeId: "1182",
        time: localized("10분 전", "10 min ago"),
        text: localized(
          "배정 인원을 선택한 뒤 바로 수락하고 진행중인 프로젝트로 넘기겠습니다.",
          "I will assign the team members and accept it right away so it moves to active projects.",
        ),
      },
    ],
    "1237": [
      {
        id: "1237-1",
        author: localized("홍길동", "Hong Gil-dong"),
        dept: localized("AI서비스 1팀", "AI Service Team 1"),
        job: localized("UX디자이너", "UX Designer"),
        roleType: localized("사원", "Employee"),
        email: "gildong.hong@company.com",
        employeeId: "260124",
        time: localized("1시간 전", "1 hour ago"),
        text: localized(
          "보안 점검 범위와 참여 인원을 확인 부탁드립니다.",
          "Please review the security audit scope and participant setup.",
        ),
      },
    ],
    "1238": [
      {
        id: "1238-1",
        author: localized("홍길동", "Hong Gil-dong"),
        dept: localized("AI서비스 1팀", "AI Service Team 1"),
        job: localized("UX디자이너", "UX Designer"),
        roleType: localized("사원", "Employee"),
        email: "gildong.hong@company.com",
        employeeId: "260124",
        time: localized("30분 전", "30 min ago"),
        text: localized(
          "워크숍 일정은 다음 주 초로 보면 될까요?",
          "Should we target early next week for the workshop?",
        ),
      },
    ],
    "1240": [
      {
        id: "1240-1",
        author: localized("김지수", "Kim Ji-su"),
        dept: localized("디자인", "Design"),
        job: localized("시니어 디자이너", "Senior Designer"),
        roleType: localized("PM", "PM"),
        email: "jisoo.kim@company.com",
        employeeId: "1182",
        time: localized("15분 전", "15 min ago"),
        text: localized(
          "문안 검수 범위와 우선순위를 코멘트로 남겨주세요.",
          "Please leave the copy review scope and priorities in the comments.",
        ),
      },
    ],
    "1242": [
      {
        id: "1242-1",
        author: localized("김지수", "Kim Ji-su"),
        dept: localized("디자인", "Design"),
        job: localized("시니어 디자이너", "Senior Designer"),
        roleType: localized("PM", "PM"),
        email: "jisoo.kim@company.com",
        employeeId: "1182",
        time: localized("방금 전", "Just now"),
        text: localized(
          "프로토타입 링크와 함께 검토 포인트를 남겨주시면 바로 확인하겠습니다.",
          "Please share the prototype link and review points, and I will check them right away.",
        ),
      },
    ],
  };
}

function createInitialProjectNotes(): Record<string, ProjectNote[]> {
  return {
    "1235": [
      {
        id: "1235-note-1",
        author: localized("Jane Smith", "Jane Smith"),
        time: localized("오늘 오전 10:30", "Today, 10:30 AM"),
        note: localized(
          "초기 와이어프레임을 완료했고, 팀 리뷰를 위해 공유했습니다.",
          "Completed the initial wireframes and shared them with the team for review.",
        ),
      },
    ],
    "1237": [
      {
        id: "1237-note-1",
        author: localized("John Doe", "John Doe"),
        time: localized("오늘 오후 2:15", "Today, 2:15 PM"),
        note: localized(
          "점검 체크리스트 정리를 시작했고 진행 상황을 공유합니다.",
          "Started organizing the audit checklist and sharing progress.",
        ),
      },
    ],
    "1239": [
      {
        id: "1239-note-1",
        author: localized("최유진", "Choi Yu-jin"),
        time: localized("오늘 오전 9:20", "Today, 9:20 AM"),
        note: localized(
          "대시보드 필터 구조를 정리하고 첫 화면 개선안을 준비중입니다.",
          "Organizing the dashboard filter structure and preparing the first revision.",
        ),
      },
    ],
    "1241": [
      {
        id: "1241-note-1",
        author: localized("한서준", "Han Seo-jun"),
        time: localized("오늘 오후 1:10", "Today, 1:10 PM"),
        note: localized(
          "영상 콘셉트 보드와 컷 구성 초안을 공유했습니다.",
          "Shared the video concept board and first cut outline.",
        ),
      },
    ],
  };
}

function mergeById<T extends { id: string }>(stored: T[], seeded: T[]) {
  const storedIds = new Set(stored.map((item) => item.id));
  return [...stored, ...seeded.filter((item) => !storedIds.has(item.id))];
}

function createInitialNotifications(): AppNotification[] {
  return [
    {
      id: "notif-1",
      text: localized("새 요청이 귀하의 부서에 배정되었습니다", "New request assigned to your department"),
      time: localized("5분 전", "5 min ago"),
      createdAt: "2026-04-15T11:55:00+09:00",
      to: "/received",
    },
    {
      id: "notif-2",
      text: localized("프로젝트 일정이 갱신되었습니다", "Project schedule was updated"),
      time: localized("1시간 전", "1 hour ago"),
      createdAt: "2026-04-15T11:00:00+09:00",
      to: "/calendar",
    },
  ];
}

function createInitialUsers(): ManagedUser[] {
  return [
    {
      id: "user-employee-1",
      name: localized("나사원", "Na Sa-won"),
      email: "saone@company.com",
      departmentJob: localized("AI서비스 1팀, Frontend 개발자", "AI Service Team 1, Frontend Engineer"),
      employeeId: "260124",
      role: "employee",
      status: "active",
    },
    {
      id: "user-pm-1",
      name: localized("제갈대장", "Jegal Dae-jang"),
      email: "daejang@company.com",
      departmentJob: localized("AI서비스 1팀, 팀장", "AI Service Team 1, Team Lead"),
      employeeId: "160124",
      role: "pm",
      status: "active",
    },
    {
      id: "user-employee-2",
      name: localized("최유진", "Choi Yu-jin"),
      email: "yujin.choi@company.com",
      departmentJob: localized("프론트엔드, Frontend 개발자", "Frontend, Frontend Engineer"),
      employeeId: "410224",
      role: "employee",
      status: "invited",
    },
  ];
}

function getInitialState(): StoredState {
  if (typeof window !== "undefined") {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as StoredState;

      return {
        ...parsed,
        requests: mergeById(
          parsed.requests.map((request) => ({
            ...request,
            urgency: request.urgency ?? "medium",
            requestedRole: request.requestedRole ?? (request as CollaborationRequest & { role?: Localized<string> }).role ?? localized("요청자", "Requester"),
            assignedMembers: request.assignedMembers ?? [],
          })),
          initialRequests.map(cloneRequest),
        ),
        activeProjects: mergeById(
          parsed.activeProjects.map((project) => ({
            ...project,
            projectRole: project.projectRole ?? (project as ActiveProject & { role?: Localized<string> }).role ?? localized("협업 담당", "Collaborator"),
            progressStatus: project.progressStatus ?? (project.startDate <= "2026-04-15" && project.endDate >= "2026-04-15" ? "in_progress" : "accepted"),
          })),
          initialActiveProjects.map(cloneActiveProject),
        ),
        completedProjects: mergeById(
          parsed.completedProjects.map((project) => ({
            ...project,
            projectRole: project.projectRole ?? (project as CompletedProject & { role?: Localized<string> }).role ?? localized("협업 담당", "Collaborator"),
            progressStatus: "completed",
            completedAt: project.completedAt ?? `${project.endDate}T18:00:00+09:00`,
          })),
          initialCompletedProjects.map(cloneCompletedProject),
        ),
        notifications:
          parsed.notifications.length > 0
            ? parsed.notifications.map((notification) => ({
                ...notification,
                createdAt: notification.createdAt ?? "2026-04-15T12:00:00+09:00",
              }))
            : createInitialNotifications(),
        users: mergeById(parsed.users ?? [], createInitialUsers()),
        requestComments: {
          ...createInitialComments(),
          ...parsed.requestComments,
        },
        projectNotes: {
          ...createInitialProjectNotes(),
          ...parsed.projectNotes,
        },
      };
    }
  }

  return {
    requests: initialRequests.map(cloneRequest),
    activeProjects: initialActiveProjects.map(cloneActiveProject),
    completedProjects: initialCompletedProjects.map(cloneCompletedProject),
    notifications: createInitialNotifications(),
    users: createInitialUsers(),
    requestComments: createInitialComments(),
    projectNotes: createInitialProjectNotes(),
  };
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const initialState = useMemo(getInitialState, []);
  const [requests, setRequests] = useState(initialState.requests);
  const [activeProjects, setActiveProjects] = useState(initialState.activeProjects);
  const [completedProjects, setCompletedProjects] = useState(initialState.completedProjects);
  const [notifications, setNotifications] = useState(initialState.notifications);
  const [users, setUsers] = useState(initialState.users);
  const [requestComments, setRequestComments] = useState(initialState.requestComments);
  const [projectNotes, setProjectNotes] = useState(initialState.projectNotes);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        requests,
        activeProjects,
        completedProjects,
        notifications,
        users,
        requestComments,
        projectNotes,
      } satisfies StoredState),
    );
  }, [requests, activeProjects, completedProjects, notifications, users, requestComments, projectNotes]);

  const sentRequests = useMemo(
    () => requests.filter((request) => request.direction === "sent"),
    [requests],
  );
  const receivedRequests = useMemo(
    () => requests.filter((request) => request.direction === "received"),
    [requests],
  );

  const addNotification = (text: Localized<string>, to: string) => {
    setNotifications((prev) => [
      {
        id: `${Date.now()}-${prev.length}`,
        text,
        time: localized("방금 전", "Just now"),
        createdAt: "2026-04-15T12:00:00+09:00",
        to,
      },
      ...prev,
    ]);
  };

  const addUser = (user: {
    name: string;
    email: string;
    department: string;
    job: string;
    employeeId: string;
    role: "employee" | "pm";
  }) => {
    setUsers((prev) => [
      {
        id: `user-${Date.now()}`,
        name: localizeInput(user.name),
        email: user.email,
        departmentJob: localized(
          `${user.department}, ${user.job}`,
          `${user.department}, ${user.job}`,
        ),
        employeeId: user.employeeId,
        role: user.role,
        status: "invited",
      },
      ...prev,
    ]);

    addNotification(
      localized(
        `${user.role === "pm" ? "PM" : "사원"} 계정이 추가되었습니다`,
        `${user.role === "pm" ? "PM" : "Employee"} account was added`,
      ),
      "/users",
    );
  };

  const updateUser = (id: string, user: {
    name: string;
    email: string;
    department: string;
    job: string;
    employeeId: string;
    role: "employee" | "pm";
  }) => {
    setUsers((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: localizeInput(user.name),
              email: user.email,
              departmentJob: localized(`${user.department}, ${user.job}`, `${user.department}, ${user.job}`),
              employeeId: user.employeeId,
              role: user.role,
            }
          : item,
      ),
    );

    addNotification(
      localized("사용자 정보가 수정되었습니다", "User information was updated"),
      "/users",
    );
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));

    addNotification(
      localized("사용자가 삭제되었습니다", "User was deleted"),
      "/users",
    );
  };

  const createRequest = (values: RequestFormValues) => {
    const nextId = String(
      requests.reduce((maxId, request) => Math.max(maxId, Number(request.id)), 1237) + 1,
    );

    const newRequest: CollaborationRequest = {
      id: nextId,
      title: localizeInput(values.title),
      department: localizeInput(values.department),
      targetDepartment: localized("협업 부서 미정", "Collaboration team TBD"),
      status: "requested",
      urgency: values.urgency,
      roleTags: values.roleTags,
      requestedRole: localized("요청자", "Requester"),
      participantCount: values.participantCount,
      startDate: values.startDate,
      endDate: values.endDate,
      description: localizeInput(values.description),
      direction: "sent",
      assignedMembers: [],
    };

    setRequests((prev) => [newRequest, ...prev]);
    setRequestComments((prev) => ({ ...prev, [nextId]: [] }));
    addNotification(
      localized(`요청 #${nextId}이 생성되었습니다`, `Request #${nextId} was created`),
      `/requests/${nextId}`,
    );

    return nextId;
  };

  const updateRequest = (id: string, values: RequestFormValues) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === id
          ? {
              ...request,
              title: localizeInput(values.title),
              department: localizeInput(values.department),
              urgency: values.urgency,
              roleTags: values.roleTags,
              participantCount: values.participantCount,
              startDate: values.startDate,
              endDate: values.endDate,
              description: localizeInput(values.description),
            }
          : request,
      ),
    );

    addNotification(
      localized(`요청 #${id} 내용이 수정되었습니다`, `Request #${id} was updated`),
      `/requests/${id}`,
    );
  };

  const deleteRequest = (id: string) => {
    setRequests((prev) => prev.filter((request) => request.id !== id));
    setRequestComments((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setNotifications((prev) => prev.filter((notification) => notification.to !== `/requests/${id}`));

    addNotification(
      localized(`요청 #${id}이 삭제되었습니다`, `Request #${id} was deleted`),
      "/requests",
    );
  };

  const addRequestComment = (id: string, text: string, role: "employee" | "pm" | "admin") => {
    if (!text.trim()) return;

    const authorInfo =
      role === "pm"
        ? {
            author: localized("김지수", "Kim Ji-su"),
            dept: localized("디자인", "Design"),
            job: localized("시니어 디자이너", "Senior Designer"),
            roleType: localized("PM", "PM"),
            email: "jisoo.kim@company.com",
            employeeId: "1182",
          }
        : role === "admin"
          ? {
              author: localized("관리자", "Admin"),
              dept: localized("운영", "Operations"),
              job: localized("시스템 관리자", "System Administrator"),
              roleType: localized("관리자", "Admin"),
              email: "admin@company.com",
              employeeId: "000001",
            }
          : {
              author: localized("홍길동", "Hong Gil-dong"),
              dept: localized("AI서비스 1팀", "AI Service Team 1"),
              job: localized("UX디자이너", "UX Designer"),
              roleType: localized("사원", "Employee"),
              email: "gildong.hong@company.com",
              employeeId: "260124",
            };

    setRequestComments((prev) => ({
      ...prev,
      [id]: [
        ...(prev[id] ?? []),
        {
          id: `${id}-${Date.now()}`,
          author: authorInfo.author,
          dept: authorInfo.dept,
          job: authorInfo.job,
          roleType: authorInfo.roleType,
          email: authorInfo.email,
          employeeId: authorInfo.employeeId,
          text: localizeInput(text.trim()),
          time: localized("방금 전", "Just now"),
        },
      ],
    }));
  };

  const acceptRequest = (id: string, members: TeamMember[]) => {
    const request = requests.find((item) => item.id === id);
    if (!request) return;

    setRequests((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "accepted",
              assignedMembers: members,
            }
          : item,
      ),
    );

    setActiveProjects((prev) => {
      const existingProject = prev.find((project) => project.id === id);
      if (existingProject) {
        return prev.map((project) =>
          project.id === id
            ? {
                ...project,
                title: request.title,
                department: request.targetDepartment,
                participantCount: members.length || request.participantCount,
                startDate: request.startDate.split("T")[0],
                endDate: request.endDate.split("T")[0],
                description: request.description,
                projectRole: members[0]?.job ?? localized("협업 담당", "Collaborator"),
                progressStatus: request.startDate.split("T")[0] <= "2026-04-15" ? "in_progress" : "accepted",
              }
            : project,
        );
      }

      return [
        {
          id,
          title: request.title,
          department: request.targetDepartment,
          projectRole: members[0]?.job ?? localized("협업 담당", "Collaborator"),
          participantCount: members.length || request.participantCount,
          startDate: request.startDate.split("T")[0],
          endDate: request.endDate.split("T")[0],
          description: request.description,
          progressStatus: request.startDate.split("T")[0] <= "2026-04-15" ? "in_progress" : "accepted",
        },
        ...prev,
      ];
    });

    addNotification(
      localized(
        `요청 #${id}이 수락되어 진행중인 프로젝트에 반영되었습니다`,
        `Request #${id} was accepted and moved to active projects`,
      ),
      "/projects",
    );
  };

  const completeProject = (id: string) => {
    const project = activeProjects.find((item) => item.id === id);
    if (!project) return;

    setActiveProjects((prev) => prev.filter((item) => item.id !== id));
    setCompletedProjects((prev) => [
      {
        id: project.id,
        title: project.title,
        department: project.department,
        projectRole: project.projectRole,
        participantCount: project.participantCount,
        startDate: project.startDate,
        endDate: project.endDate,
        description: project.description,
        progressStatus: "completed",
        completedAt: "2026-04-15T18:00:00+09:00",
      },
      ...prev.filter((item) => item.id !== id),
    ]);

    addNotification(
      localized(`프로젝트 #${id}이 완료되어 히스토리로 이동했습니다`, `Project #${id} was completed and moved to history`),
      `/history/${id}`,
    );
  };

  const addProjectNote = (id: string, text: string) => {
    if (!text.trim()) return;

    setProjectNotes((prev) => ({
      ...prev,
      [id]: [
        ...(prev[id] ?? []),
        {
          id: `${id}-note-${Date.now()}`,
          author: localized("홍길동", "Hong Gil-dong"),
          time: localized("방금 전", "Just now"),
          note: localizeInput(text.trim()),
        },
      ],
    }));
  };

  const value = useMemo<AppStateValue>(
    () => ({
      requests,
      activeProjects,
      completedProjects,
      notifications,
      users,
      requestComments,
      projectNotes,
      sentRequests,
      receivedRequests,
      getRequestById: (id) => requests.find((request) => request.id === id),
      getActiveProjectById: (id) => activeProjects.find((project) => project.id === id),
      getCompletedProjectById: (id) => completedProjects.find((project) => project.id === id),
      addUser,
      updateUser,
      deleteUser,
      createRequest,
      updateRequest,
      deleteRequest,
      addRequestComment,
      acceptRequest,
      completeProject,
      addProjectNote,
    }),
    [
      requests,
      activeProjects,
      completedProjects,
      notifications,
      users,
      requestComments,
      projectNotes,
      sentRequests,
      receivedRequests,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }

  return context;
}
