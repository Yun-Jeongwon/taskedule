import { Link, useOutletContext } from "react-router";
import { useMemo, useState } from "react";
import { useLanguage } from "../i18n";
import { useAppState } from "../appState";

export default function History() {
  const { pick, t } = useLanguage();
  const { completedProjects } = useAppState();
  const { userRole } = useOutletContext<{ userRole: "employee" | "pm" | "admin" }>();
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  const departmentHistory = Array.from(
    completedProjects.reduce((map, project) => {
      const key = pick(project.department);
      map.set(key, (map.get(key) ?? 0) + 1);
      return map;
    }, new Map<string, number>()),
  );

  const filteredHistory = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const sorted = [...completedProjects].sort((a, b) => b.completedAt.localeCompare(a.completedAt));

    if (!normalized) return sorted;

    return sorted.filter((project) =>
      project.id.toLowerCase().includes(normalized) ||
      pick(project.title).toLowerCase().includes(normalized) ||
      pick(project.department).toLowerCase().includes(normalized) ||
      pick(project.projectRole).toLowerCase().includes(normalized)
    );
  }, [completedProjects, pick, query]);

  const totalPages = Math.max(1, Math.ceil(filteredHistory.length / PAGE_SIZE));
  const paginatedHistory = filteredHistory.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("히스토리", "History")}</h1>
        <p className="text-neutral-600 mt-1">
          {t("완료된 프로젝트만 조회할 수 있는 읽기 전용 화면입니다", "This is a read-only view for completed projects only")}
        </p>
      </div>

      {userRole === "admin" && (
        <div className="bg-white border-2 border-neutral-300 p-6 mb-6">
          <h2 className="text-lg font-bold text-neutral-900">{t("부서별 완료 이력", "Department Completion History")}</h2>
          <div className="grid grid-cols-4 gap-4 mt-4">
            {departmentHistory.map(([department, count]) => (
              <div key={department} className="border border-neutral-300 p-4 bg-neutral-50">
                <p className="text-sm font-bold text-neutral-900">{department}</p>
                <p className="text-xs text-neutral-600 mt-2">
                  {t("완료 프로젝트", "Completed Projects")} {count}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white border-2 border-neutral-300 p-6 mb-6">
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.2fr)] gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("기간", "Period")}</label>
            <select className="w-full px-3 py-2 border-2 border-neutral-300 rounded bg-white">
              <option>{t("최근 3개월", "Last 3 months")}</option>
              <option>{t("최근 6개월", "Last 6 months")}</option>
              <option>{t("최근 1년", "Last year")}</option>
              <option>{t("전체 기간", "All time")}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("역할", "Role")}</label>
            <select className="w-full px-3 py-2 border-2 border-neutral-300 rounded bg-white">
              <option>{t("전체 역할", "All Roles")}</option>
              <option>{t("요청자", "Requester")}</option>
              <option>{t("협업 담당", "Collaborator")}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("부서", "Department")}</label>
            <select className="w-full px-3 py-2 border-2 border-neutral-300 rounded bg-white">
              <option>{t("전체 부서", "All Departments")}</option>
              <option>{t("디자인", "Design")}</option>
              <option>{t("엔지니어링", "Engineering")}</option>
              <option>{t("마케팅", "Marketing")}</option>
              <option>{t("애널리틱스", "Analytics")}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("검색", "Search")}</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={t("히스토리를 검색하세요...", "Search history...")}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setCurrentPage(1);
                }}
                className="flex-1 px-3 py-2 border-2 border-neutral-300 rounded bg-white"
              />
              <button
                type="button"
                className="whitespace-nowrap px-3 py-2 border-2 border-neutral-900 rounded bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800"
              >
                {t("검색", "Search")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-neutral-300">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-neutral-300">
              <th className="text-left p-4 font-medium text-neutral-700">ID</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("프로젝트 제목", "Project Title")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("부서", "Department")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("내 역할", "Your Role")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("기간", "Duration")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("동작", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {paginatedHistory.map((project) => (
              <tr key={project.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                <td className="p-4">
                  <span className="font-mono text-sm text-neutral-600">#{project.id}</span>
                </td>
                <td className="p-4">
                  <p className="font-medium text-neutral-900">{pick(project.title)}</p>
                </td>
                <td className="p-4 text-sm text-neutral-600">{pick(project.department)}</td>
                <td className="p-4 text-sm text-neutral-600">{pick(project.projectRole)}</td>
                <td className="p-4 text-sm text-neutral-600">
                  {project.startDate} ~ {project.endDate}
                </td>
                <td className="p-4">
                    <Link to={`/history/${project.id}`}>
                      <button className="px-4 py-2 border border-neutral-300 rounded text-sm hover:bg-neutral-100">
                        {t("상세 보기", "View Details")}
                      </button>
                    </Link>
                </td>
              </tr>
            ))}
            {paginatedHistory.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-sm text-neutral-500">
                  {t("완료된 프로젝트가 없습니다", "No completed projects yet")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredHistory.length > PAGE_SIZE && (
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
