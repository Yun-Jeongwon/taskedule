import { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router";
import { useLanguage } from "../i18n";
import { useAppState } from "../appState";

export default function ActiveProjects() {
  const { pick, t } = useLanguage();
  const { userRole } = useOutletContext<{ userRole: "employee" | "pm" | "admin" }>();
  const { activeProjects: projects, getRequestById } = useAppState();
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  const getUrgencyMeta = (projectId: string) => {
    const urgency = getRequestById(projectId)?.urgency ?? "medium";

    if (urgency === "critical") {
      return {
        label: t("긴급", "Critical"),
        className: "bg-red-700 border-red-700 text-white",
      };
    }

    if (urgency === "high") {
      return {
        label: t("높음", "High"),
        className: "bg-orange-50 border-orange-500 text-orange-900",
      };
    }

    if (urgency === "low") {
      return {
        label: t("낮음", "Low"),
        className: "bg-neutral-50 border-neutral-300 text-neutral-700",
      };
    }

    return {
      label: t("보통", "Medium"),
      className: "bg-blue-50 border-blue-300 text-blue-900",
    };
  };

  const getProgressState = (progressStatus: "accepted" | "in_progress") => {
    if (progressStatus === "in_progress") {
      return {
        label: t("진행중", "In Progress"),
        className: "bg-pink-50 border-pink-600 text-pink-900",
      };
    }

    return {
      label: t("수락됨", "Accepted"),
      className: "bg-blue-50 border-blue-600 text-blue-900",
    };
  };

  const filteredProjects = projects.filter((project) => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return true;

    return (
      project.id.toLowerCase().includes(normalizedQuery) ||
      pick(project.title).toLowerCase().includes(normalizedQuery) ||
      pick(project.department).toLowerCase().includes(normalizedQuery) ||
      pick(getUrgencyMeta(project.id).label).toLowerCase().includes(normalizedQuery)
    );
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => a.startDate.localeCompare(b.startDate));
  const totalPages = Math.max(1, Math.ceil(sortedProjects.length / PAGE_SIZE));
  const paginatedProjects = sortedProjects.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const departmentSummary = useMemo(
    () =>
      Array.from(
        filteredProjects.reduce((map, project) => {
          const key = pick(project.department);
          const current = map.get(key) ?? { department: key, total: 0, inProgress: 0, accepted: 0 };
          const inProgress = project.progressStatus === "in_progress";
          current.total += 1;
          if (inProgress) {
            current.inProgress += 1;
          } else {
            current.accepted += 1;
          }
          map.set(key, current);
          return map;
        }, new Map<string, { department: string; total: number; inProgress: number; accepted: number }>()),
      ).map(([, value]) => value),
    [filteredProjects, pick],
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("전체 프로젝트", "All Projects")}</h1>
        <p className="text-neutral-600 mt-1">
          {userRole === "admin"
            ? t("전체 부서의 수락됨 및 진행중 프로젝트를 모두 조회합니다", "View all accepted and in-progress projects across every department")
            : t("수락되었거나 현재 진행중인 전체 프로젝트 목록", "All accepted or in-progress projects")}
        </p>
        <p className="text-xs text-neutral-500 mt-2">
          {t(
            "현재 날짜 기준으로 시작 전 항목은 수락됨, 진행 기간 내 항목은 진행중으로 표시됩니다.",
            "Statuses are calculated from today's date: future items are accepted, current date-range items are in progress.",
          )}
        </p>
      </div>

      <div className="bg-white border-2 border-neutral-300 p-6 mb-6">
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          {t("검색", "Search")}
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("프로젝트명, ID, 부서, 긴급도로 검색", "Search by project name, ID, department, or urgency")}
            className="flex-1 px-4 py-3 border-2 border-neutral-300 rounded bg-white"
          />
          <button
            type="button"
            className="whitespace-nowrap px-5 py-3 border-2 border-neutral-900 rounded bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800"
          >
            {t("검색", "Search")}
          </button>
        </div>
      </div>

      {userRole === "admin" && (
        <div className="bg-white border-2 border-neutral-300 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-neutral-900">{t("부서별 진행 현황", "Department Progress Overview")}</h2>
              <p className="text-xs text-neutral-500 mt-1">
                {t("관리자는 전체 부서의 진행중/수락됨 상태를 함께 확인할 수 있습니다.", "Admins can review in-progress and accepted statuses across all departments.")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {departmentSummary.map((item) => (
              <div key={item.department} className="border border-neutral-300 p-4 bg-neutral-50">
                <p className="text-sm font-bold text-neutral-900">{item.department}</p>
                <p className="text-xs text-neutral-600 mt-2">{t("전체", "Total")} {item.total}</p>
                <p className="text-xs text-blue-700 mt-1">{t("진행중", "In Progress")} {item.inProgress}</p>
                <p className="text-xs text-blue-700 mt-1">{t("수락됨", "Accepted")} {item.accepted}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white border-2 border-neutral-300">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-neutral-300">
              <th className="text-left p-4 font-medium text-neutral-700">{t("프로젝트명", "Project Name")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("긴급도", "Urgency")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("참여 인원", "Participants")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("진행 상태", "Progress Status")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("시작 날짜", "Start Date")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("종료 날짜", "End Date")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("상세", "Details")}</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProjects.map((project) => {
              const progressState = getProgressState(project.progressStatus);
              const urgency = getUrgencyMeta(project.id);

              return (
                <tr key={project.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <p className="font-medium text-neutral-900">{pick(project.title)}</p>
                    <p className="text-xs text-neutral-500 mt-1">#{project.id} · {pick(project.department)}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 border text-xs whitespace-nowrap ${urgency.className}`}>
                      {urgency.label}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-neutral-600">{project.participantCount}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 border text-xs whitespace-nowrap ${progressState.className}`}>
                      {progressState.label}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-neutral-600">{project.startDate}</td>
                  <td className="p-4 text-sm text-neutral-600">{project.endDate}</td>
                  <td className="p-4">
                    <Link to={`/projects/${project.id}`}>
                      <button className="px-4 py-2 border border-neutral-300 rounded text-sm hover:bg-neutral-100">
                        {t("상세 보기", "View Details")}
                      </button>
                    </Link>
                  </td>
                </tr>
              );
            })}
            {paginatedProjects.length === 0 && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-sm text-neutral-500">
                  {t("조건에 맞는 전체 프로젝트가 없습니다", "No projects match the current search")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {sortedProjects.length > PAGE_SIZE && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`min-w-9 px-3 py-2 border rounded text-sm ${
                currentPage === page
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
