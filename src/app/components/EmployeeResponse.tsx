import { Link } from "react-router";
import { useLanguage } from "../i18n";

export default function EmployeeResponse() {
  const { t } = useLanguage();

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/requests/1234" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← {t("요청으로 돌아가기", "Back to Request")}
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("배정된 요청", "Assigned Request")}</h1>
        <p className="text-neutral-600 mt-1">
          {t("협업 요청 검토 및 응답", "Review and Respond to Collaboration Request")}
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        <div className="bg-white border-2 border-neutral-300 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="font-mono text-sm text-neutral-500">#1234</span>
              <h2 className="text-xl font-bold text-neutral-900 mt-1">
                {t("웹사이트 리디자인 지원", "Website Redesign Support")}
              </h2>
            </div>
            <span className="px-3 py-1 bg-yellow-100 border border-yellow-600 text-yellow-900 text-xs">
              {t("일정 조율중", "Coordinating Schedule")}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("요청자", "Requester")}</p>
              <p className="text-sm font-medium text-neutral-900">
                {t("홍길동 (엔지니어링)", "Hong Gil-dong (Engineering)")}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("배정 역할", "Your Role")}</p>
              <p className="text-sm font-medium text-neutral-900">
                {t("선임 UI/UX 디자이너", "Senior UI/UX Designer")}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("우선순위", "Priority")}</p>
              <p className="text-sm font-medium text-neutral-900">{t("높음", "High")}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("요청 유형", "Request Type")}</p>
              <p className="text-sm font-medium text-neutral-900">{t("프로젝트", "Project")}</p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs text-neutral-500 mb-2">{t("선호 일정", "Preferred Schedule")}</p>
            <p className="text-sm text-neutral-900">
              {t("2026년 4월 15일 화요일, 오후 2시", "Tuesday, April 15, 2026 at 2:00 PM")}
            </p>
          </div>

          <div>
            <p className="text-xs text-neutral-500 mb-2">{t("설명", "Description")}</p>
            <p className="text-sm text-neutral-700 leading-relaxed">
              {t(
                "웹사이트 리디자인 프로젝트를 위한 디자인 지원이 필요합니다. 랜딩 페이지 제작, 제품 페이지 업데이트, 전반적인 사용자 경험 개선이 포함됩니다. 엔지니어링 팀과 긴밀하게 협업할 수 있는 UI/UX 전문가를 찾고 있습니다.",
                "We need design support for the website redesign project. The work includes a landing page, product page updates, and broader UX improvements. We are looking for a UI/UX specialist who can collaborate closely with the engineering team.",
              )}
            </p>
          </div>
        </div>

        <div className="bg-white border-2 border-neutral-300 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-neutral-900">{t("일정 조율", "Schedule Coordination")}</h2>
            </div>
            <span className="px-3 py-1 bg-yellow-100 border border-yellow-600 text-yellow-900 text-xs">
              {t("미확정", "Not Finalized")}
            </span>
          </div>

          <div className="space-y-3 mb-4">
            <div className="border-l-2 border-neutral-300 pl-4">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-medium text-sm text-neutral-900">{t("홍길동", "Hong Gil-dong")}</span>
                <span className="text-xs text-neutral-400">• {t("2시간 전", "2 hours ago")}</span>
              </div>
              <p className="text-sm text-neutral-700">
                {t(
                  "일정은 유동적입니다. 언제가 가장 편하신가요?",
                  "The schedule is flexible. What time works best for you?",
                )}
              </p>
            </div>
            <div className="border-l-2 border-neutral-300 pl-4">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-medium text-sm text-neutral-900">{t("나", "You")}</span>
                <span className="text-xs text-neutral-400">• {t("1시간 전", "1 hour ago")}</span>
              </div>
              <p className="text-sm text-neutral-700">
                {t(
                  "화요일 오후 2시가 저에게 적합합니다. 확정할까요?",
                  "Tuesday at 2 PM works perfectly for me. Shall we confirm it?",
                )}
              </p>
            </div>
          </div>

          <Link to="/requests/1234" className="text-sm text-neutral-600 hover:text-neutral-900">
            {t("전체 논의 보기", "View full discussion")} →
          </Link>
        </div>

        <div className="bg-white border-2 border-neutral-300 p-6">
          <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("응답", "Your Response")}</h2>

          <div className="bg-yellow-50 border border-yellow-600 p-4 mb-6">
            <p className="text-sm text-yellow-900">
              {t(
                "일정이 댓글을 통해 확정된 후에만 요청을 수락할 수 있습니다.",
                "You can only accept this request after the schedule has been finalized through comments.",
              )}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <button
                disabled
                className="w-full bg-neutral-300 text-neutral-500 px-6 py-3 rounded font-medium cursor-not-allowed"
              >
                {t("요청 수락 (일정 확정 필요)", "Accept Request (Schedule must be finalized first)")}
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-300" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-xs text-neutral-500">{t("또는", "OR")}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                {t("거절 사유", "Reject with Reason")}
              </label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white resize-none mb-2"
                placeholder={t(
                  "요청을 수락할 수 없는 이유를 설명해주세요...",
                  "Explain why you cannot accept this request...",
                )}
              />
              <button className="border-2 border-neutral-900 text-neutral-900 px-6 py-2 rounded font-medium hover:bg-neutral-900 hover:text-white">
                {t("요청 거절", "Reject Request")}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border-2 border-green-600 p-6">
          <h3 className="text-sm font-bold text-green-900 mb-1">
            {t("일정 확정 후:", "After the schedule is finalized:")}
          </h3>
          <button className="w-full bg-neutral-900 text-white px-6 py-3 rounded font-medium">
            ✓ {t("요청 수락", "Accept Request")}
          </button>
        </div>
      </div>
    </div>
  );
}
