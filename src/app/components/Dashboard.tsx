import { Link, useOutletContext } from "react-router";
import { useEffect, useState } from "react";
import { localized, useLanguage } from "../i18n";
import { useAppState } from "../appState";
import Admin from "./Admin";

export default function Dashboard() {
  const { userRole } = useOutletContext<{ userRole: "employee" | "pm" | "admin" }>();
  const [role, setRole] = useState<"employee" | "pm" | "admin">("employee");
  const { pick, t } = useLanguage();
  const { sentRequests, receivedRequests, activeProjects, notifications } = useAppState();
  const today = "2026-04-14";

  useEffect(() => {
    setRole(userRole || (localStorage.getItem("userRole") as any) || "employee");
  }, [userRole]);

  const upcomingScheduleCount = activeProjects.filter((project) => today <= project.endDate).length;
  const recentRequests = [...sentRequests, ...receivedRequests].slice(0, 4).map((request) => ({
    id: request.id,
    title: request.title,
    dept: request.department,
    status:
      request.status === "requested"
        ? localized("요청됨", "Requested")
        : localized("수락됨", "Accepted"),
    priority:
      request.urgency === "critical"
        ? localized("긴급", "Critical")
        : request.urgency === "high"
          ? localized("높음", "High")
          : request.urgency === "low"
            ? localized("낮음", "Low")
            : localized("보통", "Medium"),
    priorityTone: request.urgency,
    to: request.direction === "received" ? `/received/${request.id}` : `/requests/${request.id}`,
    statusTone: request.status,
  }));

  const summaryCards = [
    { label: localized("내 요청", "My Requests"), value: String(sentRequests.length), change: localized("보낸 요청 목록", "Sent request list"), to: "/requests" },
    { label: localized("응답 대기중", "Waiting for Response"), value: String(receivedRequests.filter((request) => request.status === "requested").length), change: localized("받은 요청 확인", "Check received requests"), to: "/received" },
    { label: localized("전체 프로젝트", "All Projects"), value: String(activeProjects.length), change: localized("수락됨 / 진행중 프로젝트", "Accepted / in-progress projects"), to: "/projects" },
    { label: localized("다가오는 일정", "Upcoming Schedules"), value: String(upcomingScheduleCount), change: localized("이번 주 일정", "This week's schedule"), to: "/calendar" },
  ];

  if (role === "admin") {
    return <Admin />;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("대시보드", "Dashboard")}</h1>
        <p className="text-neutral-600 mt-1">
          {role === "pm"
            ? t("팀 협업 활동 개요", "Team Collaboration Overview")
            : t("협업 활동 개요", "Collaboration Activity Overview")}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {summaryCards.map((card) => (
          <Link key={card.to} to={card.to}>
            <div className="bg-white border-2 border-neutral-300 p-6 hover:border-neutral-900 cursor-pointer">
              <p className="text-sm font-medium text-neutral-900 mb-2">{pick(card.label)}</p>
              <p className="text-3xl font-bold text-neutral-900 mb-1">{card.value}</p>
              <p className="text-xs text-neutral-500">{pick(card.change)}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Recent Notifications */}
        <div className="col-span-1">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">
              {t("최근 알림", "Recent Notifications")}
            </h2>
            <div className="space-y-3">
              {notifications.slice(0, 4).map((notif) => (
                <Link key={notif.id} to={notif.to} className="block pb-3 border-b border-neutral-200 last:border-0">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-neutral-900 rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-neutral-900">{pick(notif.text)}</p>
                      <p className="text-xs text-neutral-500 mt-1">{pick(notif.time)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="col-span-2">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-neutral-900">
                  {t("최근 요청", "Recent Requests")}
                </h2>
              </div>
              <Link to="/requests" className="text-sm text-neutral-600 hover:text-neutral-900">
                {t("전체보기", "View All")} →
              </Link>
            </div>
            <div className="space-y-2">
              {recentRequests.map((req) => (
                <Link key={req.id} to={req.to}>
                  <div className="p-4 border border-neutral-300 hover:border-neutral-900">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-mono text-neutral-500">#{req.id}</span>
                          <span className={`px-2 py-0.5 text-xs border ${
                            req.priorityTone === 'critical' ? 'border-red-700 bg-red-700 text-white' :
                            req.priorityTone === 'high' ? 'border-orange-500 bg-orange-50 text-orange-900' :
                            req.priorityTone === 'low' ? 'border-neutral-300 bg-neutral-50 text-neutral-600' :
                            'border-blue-300 bg-blue-50 text-blue-900'
                          }`}>
                            {pick(req.priority)}
                          </span>
                          <span className={`px-2 py-0.5 text-xs border ${
                            req.statusTone === "requested"
                              ? "border-yellow-500 bg-yellow-50 text-yellow-900"
                              : "border-blue-500 bg-blue-50 text-blue-900"
                          }`}>
                            {pick(req.status)}
                          </span>
                        </div>
                        <p className="font-medium text-neutral-900">{pick(req.title)}</p>
                        <p className="text-sm text-neutral-600 mt-1">{pick(req.dept)}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
