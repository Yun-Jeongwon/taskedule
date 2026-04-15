import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useAppState } from "../appState";
import { useLanguage } from "../i18n";

const PAGE_SIZE = 10;

export default function Notifications() {
  const { notifications } = useAppState();
  const { pick, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredNotifications = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const sorted = [...notifications].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    if (!normalized) return sorted;

    return sorted.filter((item) => pick(item.text).toLowerCase().includes(normalized));
  }, [notifications, pick, query]);

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / PAGE_SIZE));
  const paginatedNotifications = filteredNotifications.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("알림", "Notifications")}</h1>
        <p className="text-neutral-600 mt-1">{t("로그인한 사용자의 최근 알림 목록", "Recent notifications for the signed-in user")}</p>
      </div>

      <div className="bg-white border-2 border-neutral-300 p-6 mb-6">
        <label className="block text-sm font-medium text-neutral-700 mb-2">{t("검색", "Search")}</label>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("알림 내용을 검색하세요...", "Search notification text...")}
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

      <div className="bg-white border-2 border-neutral-300">
        {paginatedNotifications.length > 0 ? (
          <div className="divide-y divide-neutral-200">
            {paginatedNotifications.map((notification) => (
              <Link key={notification.id} to={notification.to} className="block p-5 hover:bg-neutral-50">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-2 h-2 rounded-full bg-neutral-900 mt-2 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm text-neutral-900">{pick(notification.text)}</p>
                      <p className="text-xs text-neutral-500 mt-1">{pick(notification.time)}</p>
                    </div>
                  </div>
                  <span className="text-xs text-neutral-500 whitespace-nowrap">{notification.to}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-sm text-neutral-500">
            {t("표시할 알림이 없습니다", "There are no notifications to show")}
          </div>
        )}
      </div>

      {filteredNotifications.length > PAGE_SIZE && (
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
