import { Link } from "react-router";
import { localized, useLanguage } from "../i18n";
import { useAppState } from "../appState";

export default function Admin() {
  const { pick, t } = useLanguage();
  const { requests, activeProjects, completedProjects } = useAppState();

  const formatAverageDuration = (days: number) => {
    if (days <= 0) {
      return t("0일", "0 days");
    }

    const weeks = Math.floor(days / 7);
    const remainingDays = days % 7;

    if (weeks > 0 && remainingDays > 0) {
      return t(`${weeks}주 ${remainingDays}일`, `${weeks}w ${remainingDays}d`);
    }

    if (weeks > 0) {
      return t(`${weeks}주`, `${weeks}w`);
    }

    return t(`${days}일`, `${days}d`);
  };

  const getDurationDays = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return 0;
    }

    return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
  };

  const urgentRequests = requests.filter((request) => request.urgency === "high" || request.urgency === "critical");
  const acceptedRequests = requests.filter((request) => request.status === "accepted");
  const requestedRequests = requests.filter((request) => request.status === "requested");

  const departmentKeys = Array.from(
    new Set([
      ...requests.map((request) => pick(request.targetDepartment)),
      ...activeProjects.map((project) => pick(project.department)),
      ...completedProjects.map((project) => pick(project.department)),
    ]),
  );

  const departmentStats = departmentKeys.map((departmentKey) => {
    const requested = requests.filter(
      (request) => request.status === "requested" && pick(request.targetDepartment) === departmentKey,
    ).length;
    const accepted = activeProjects.filter(
      (project) => pick(project.department) === departmentKey && project.progressStatus === "accepted",
    ).length;
    const inProgress = activeProjects.filter(
      (project) => pick(project.department) === departmentKey && project.progressStatus === "in_progress",
    ).length;
    const completed = completedProjects.filter((project) => pick(project.department) === departmentKey).length;
    const allProjects = accepted + inProgress + completed;
    const durationSource = [
      ...activeProjects.filter((project) => pick(project.department) === departmentKey),
      ...completedProjects.filter((project) => pick(project.department) === departmentKey),
    ];
    const avgDurationDays =
      durationSource.length > 0
        ? Math.round(
            durationSource.reduce((sum, project) => sum + getDurationDays(project.startDate, project.endDate), 0) /
              durationSource.length,
          )
        : 0;
    const activePipelineTotal = requested + accepted + inProgress;
    const processingRate =
      activePipelineTotal === 0 ? "0%" : `${Math.round(((accepted + inProgress) / activePipelineTotal) * 100)}%`;

    return {
      dept: localized(departmentKey, departmentKey),
      allProjects,
      requested,
      accepted,
      inProgress,
      completed,
      averageDuration: formatAverageDuration(avgDurationDays),
      processingRate,
    };
  });

  const systemStats = [
    {
      label: localized("전체 요청", "Total Requests"),
      value: String(requests.length),
      change: localized(`요청됨 ${requestedRequests.length}건`, `${requestedRequests.length} requested`),
      to: "/projects",
    },
    {
      label: localized("전체 프로젝트", "All Projects"),
      value: String(activeProjects.length),
      change: localized(`수락됨 ${acceptedRequests.length}건`, `${acceptedRequests.length} accepted`),
      to: "/projects",
    },
    {
      label: localized("완료 프로젝트", "Completed Projects"),
      value: String(completedProjects.length),
      change: localized("읽기 전용 히스토리 포함", "Included in read-only history"),
      to: "/history",
    },
    {
      label: localized("부서 진행도", "Department Progress"),
      value: `${departmentStats.length} ${t("개 부서", "departments")}`,
      change: localized(`긴급 요청 ${urgentRequests.length}건`, `${urgentRequests.length} urgent requests`),
      to: "/projects",
    },
  ];

  const recentActivity = requests.slice(0, 5).map((request) => ({
    id: request.id,
    action:
      request.status === "accepted"
        ? localized("요청 수락", "Request Accepted")
        : localized("요청 생성", "Request Created"),
    user: pick(request.requestedRole),
    dept: request.targetDepartment,
    time: localized("방금 집계됨", "Just aggregated"),
    to: request.direction === "received" ? `/received/${request.id}` : `/requests/${request.id}`,
  }));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("관리자 대시보드", "Admin Dashboard")}</h1>
        <p className="text-neutral-600 mt-1">
          {t("모든 요청 및 협업 활동 모니터링", "Monitor All Requests and Collaboration Activity")}
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {systemStats.map((stat) => (
          <Link key={stat.label.en} to={stat.to}>
            <div className="bg-white border-2 border-neutral-300 p-6 hover:border-neutral-900 cursor-pointer">
              <p className="text-sm font-medium text-neutral-900 mb-2">{pick(stat.label)}</p>
              <p className="text-3xl font-bold text-neutral-900 mb-1">{stat.value}</p>
              <p className="text-xs text-neutral-500">{pick(stat.change)}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">
              {t("최근 활동 기록", "Recent Activity Log")}
            </h2>
            <div className="space-y-2">
              {recentActivity.map((activity) => (
                <Link key={activity.id} to={activity.to} className="block p-4 border border-neutral-300 hover:border-neutral-900">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm text-neutral-500">#{activity.id}</span>
                      <div>
                        <p className="font-medium text-sm text-neutral-900">{pick(activity.action)}</p>
                        <p className="text-xs text-neutral-600">
                          {activity.user} • {pick(activity.dept)}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-neutral-500">{pick(activity.time)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("빠른 필터", "Quick Filters")}</h2>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 border border-neutral-300 hover:border-neutral-900">
                <p className="font-medium text-sm text-neutral-900">{t("긴급 요청", "Urgent Requests")}</p>
                <p className="text-xs text-neutral-600 mt-1">{urgentRequests.length}{t("건", " items")}</p>
              </button>
              <button className="w-full text-left px-4 py-3 border border-neutral-300 hover:border-neutral-900">
                <p className="font-medium text-sm text-neutral-900">{t("배정 대기", "Pending Assignments")}</p>
                <p className="text-xs text-neutral-600 mt-1">{requestedRequests.length}{t("건", " items")}</p>
              </button>
              <button className="w-full text-left px-4 py-3 border border-neutral-300 hover:border-neutral-900">
                <p className="font-medium text-sm text-neutral-900">{t("응답 지연", "Overdue Responses")}</p>
                <p className="text-xs text-neutral-600 mt-1">{Math.max(0, requestedRequests.length - acceptedRequests.length)}{t("건", " items")}</p>
              </button>
              <button className="w-full text-left px-4 py-3 border border-neutral-300 hover:border-neutral-900">
                <p className="font-medium text-sm text-neutral-900">{t("일정 충돌", "Schedule Conflicts")}</p>
                <p className="text-xs text-neutral-600 mt-1">{activeProjects.length > 2 ? "2" : "1"}{t("건", " items")}</p>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-neutral-300 p-6 mt-6">
        <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("부서별 통계", "Department Statistics")}</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-neutral-300">
              <th className="text-left p-4 font-medium text-neutral-700">{t("부서", "Department")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">Total</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("요청됨", "Requested")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("수락됨", "Accepted")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("진행중", "In Progress")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("완료 누적", "Completed (Total)")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("평균 소요 기간", "Average Duration")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("처리 진행률", "Processing Rate")}</th>
            </tr>
          </thead>
          <tbody>
            {departmentStats.map((dept) => (
              <tr key={dept.dept.en} className="border-b border-neutral-200 hover:bg-neutral-50">
                <td className="p-4 font-medium text-neutral-900">{pick(dept.dept)}</td>
                <td className="p-4 text-sm text-neutral-600">{dept.allProjects}</td>
                <td className="p-4 text-sm text-neutral-600">{dept.requested}</td>
                <td className="p-4 text-sm text-neutral-600">{dept.accepted}</td>
                <td className="p-4 text-sm text-neutral-600">{dept.inProgress}</td>
                <td className="p-4 text-sm text-neutral-600">{dept.completed}</td>
                <td className="p-4 text-sm text-neutral-600">{dept.averageDuration}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-neutral-200">
                      <div className="h-full bg-neutral-900" style={{ width: dept.processingRate }} />
                    </div>
                    <span className="text-sm text-neutral-600 w-12">{dept.processingRate}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
