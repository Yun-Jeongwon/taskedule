import { useMemo, useState } from "react";
import { Link } from "react-router";
import { type CollaborationRequest } from "../mockData";
import { useLanguage } from "../i18n";
import { toDateOnly } from "../dateUtils";

type RequestTableProps = {
  requests: CollaborationRequest[];
  title: string;
  subtitle: string;
  detailBasePath: "/requests" | "/received";
};

const statusStyles = {
  requested: "bg-yellow-50 border-yellow-600 text-yellow-900",
  accepted: "bg-blue-50 border-blue-600 text-blue-900",
};

const PAGE_SIZE = 10;

export default function RequestTable({ requests, title, subtitle, detailBasePath }: RequestTableProps) {
  const { pick, t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [dueDateFilter, setDueDateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredRequests = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return requests.filter((request) => {
      if (statusFilter !== "all" && request.status !== statusFilter) {
        return false;
      }

      if (departmentFilter !== "all" && pick(request.department) !== departmentFilter) {
        return false;
      }

      if (dueDateFilter && !request.endDate.startsWith(dueDateFilter)) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        request.id.toLowerCase().includes(normalizedQuery) ||
        pick(request.title).toLowerCase().includes(normalizedQuery) ||
        pick(request.department).toLowerCase().includes(normalizedQuery) ||
        request.roleTags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [requests, statusFilter, departmentFilter, dueDateFilter, searchQuery, pick]);

  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / PAGE_SIZE));
  const paginatedRequests = filteredRequests.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const getDetailPath = (request: CollaborationRequest) =>
    request.status === "accepted" ? `/projects/${request.id}` : `${detailBasePath}/${request.id}`;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">{title}</h1>
          <p className="text-neutral-600 mt-1">{subtitle}</p>
        </div>
        <Link to="/requests/new">
          <button className="bg-neutral-900 text-white px-6 py-3 rounded font-medium hover:bg-neutral-800">
            + {t("요청 생성", "Create Request")}
          </button>
        </Link>
      </div>

      <div className="bg-white border-2 border-neutral-300 p-6 mb-6">
        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("상태", "Status")}</label>
            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 border-2 border-neutral-300 rounded bg-white"
            >
              <option value="all">{t("전체 상태", "All Statuses")}</option>
              <option value="requested">{t("요청됨", "Requested")}</option>
              <option value="accepted">{t("수락됨", "Accepted")}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("부서", "Department")}</label>
            <select
              value={departmentFilter}
              onChange={(event) => {
                setDepartmentFilter(event.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 border-2 border-neutral-300 rounded bg-white"
            >
              <option value="all">{t("전체 부서", "All Departments")}</option>
              <option value={t("디자인", "Design")}>{t("디자인", "Design")}</option>
              <option value={t("엔지니어링", "Engineering")}>{t("엔지니어링", "Engineering")}</option>
              <option value={t("마케팅", "Marketing")}>{t("마케팅", "Marketing")}</option>
              <option value={t("애널리틱스", "Analytics")}>{t("애널리틱스", "Analytics")}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("종료 날짜", "Due Date")}</label>
            <input
              value={dueDateFilter}
              onChange={(event) => {
                setDueDateFilter(event.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 border-2 border-neutral-300 rounded bg-white"
              placeholder="YYYY-MM-DD"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">{t("검색", "Search")}</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder={t("요청을 검색하세요...", "Search requests...")}
                className="flex-1 px-3 py-2 border-2 border-neutral-300 rounded bg-white"
              />
              <button
                type="button"
                className="whitespace-nowrap px-4 py-2 border-2 border-neutral-900 rounded bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800"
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
              <th className="text-left p-4 font-medium text-neutral-700">{t("제목", "Title")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("요청 부서", "Request Department")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("필요 역할", "Required Roles")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("상태", "Status")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("시작일", "Start Date")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("종료일", "End Date")}</th>
              <th className="text-left p-4 font-medium text-neutral-700">{t("상세", "Details")}</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRequests.map((req) => (
              <tr key={req.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                <td className="p-4">
                  <Link to={getDetailPath(req)} className="font-mono text-sm text-neutral-600 hover:text-neutral-900">
                    #{req.id}
                  </Link>
                </td>
                <td className="p-4">
                  <Link to={getDetailPath(req)} className="font-medium text-neutral-900 hover:underline">
                    {pick(req.title)}
                  </Link>
                </td>
                <td className="p-4 text-sm text-neutral-600">{pick(req.department)}</td>
                <td className="p-4">
                  <div className="flex gap-1 flex-wrap">
                    {req.roleTags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 border text-xs whitespace-nowrap ${statusStyles[req.status]}`}>
                    {req.status === "requested"
                      ? t("요청됨", "Requested")
                      : t("수락됨", "Accepted")}
                  </span>
                </td>
                <td className="p-4 text-sm text-neutral-600">{toDateOnly(req.startDate)}</td>
                <td className="p-4 text-sm text-neutral-600">{toDateOnly(req.endDate)}</td>
                <td className="p-4">
                  <Link to={getDetailPath(req)}>
                    <button className="px-4 py-2 border border-neutral-300 rounded text-sm hover:bg-neutral-100">
                      {t("상세 보기", "View Details")}
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
            {filteredRequests.length === 0 && (
              <tr>
                <td colSpan={8} className="p-8 text-center text-sm text-neutral-500">
                  {t("조건에 맞는 요청이 없습니다", "No requests match the current filters")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredRequests.length > PAGE_SIZE && (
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
