import { Link } from "react-router";
import { localized, useLanguage } from "../i18n";

export default function RecommendedDepartments() {
  const { pick, t } = useLanguage();

  const departments = [
    {
      name: localized("디자인", "Design"),
      matchScore: 95,
      reasons: [
        localized("UI/UX 전문 인력이 있습니다", "Has UI/UX specialists"),
        localized("프론트엔드 디자인 경험이 있습니다", "Has frontend design experience"),
        localized("유사 프로젝트 12건을 완료했습니다", "Completed 12 similar projects"),
      ],
      availability: localized("내일", "Tomorrow"),
      workload: localized("보통", "Medium"),
      avgResponseTime: localized("2시간", "2 hours"),
    },
    {
      name: localized("프로덕트", "Product"),
      matchScore: 75,
      reasons: [
        localized("UI/UX 전문성이 있습니다", "Has UI/UX expertise"),
        localized("협업 조직 경험이 있습니다", "Cross-functional experience"),
      ],
      availability: localized("다음 주", "Next week"),
      workload: localized("높음", "High"),
      avgResponseTime: localized("1일", "1 day"),
    },
    {
      name: localized("마케팅", "Marketing"),
      matchScore: 60,
      reasons: [
        localized("디자인 리소스를 보유하고 있습니다", "Has design resources"),
        localized("브랜드 경험이 풍부합니다", "Has brand experience"),
      ],
      availability: localized("2주 후", "2 weeks"),
      workload: localized("높음", "High"),
      avgResponseTime: localized("1일", "1 day"),
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/requests/1234" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← {t("요청으로 돌아가기", "Back to Request")}
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">
          {t("추천 부서", "Recommended Departments")}
        </h1>
        <p className="text-neutral-600 mt-1">
          {t("요청 #1234 - 웹사이트 리디자인 지원", "Request #1234 - Website Redesign Support")}
        </p>
      </div>

      <div className="max-w-4xl space-y-4">
        {departments.map((dept) => (
          <div key={dept.name.en} className="bg-white border-2 border-neutral-300 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-neutral-200 border-2 border-neutral-300 flex items-center justify-center">
                  <span className="text-2xl font-bold text-neutral-600">{pick(dept.name).charAt(0)}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-neutral-900">{pick(dept.name)}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-neutral-600">{t("매칭 점수:", "Match Score:")}</span>
                    <span className="text-lg font-bold text-neutral-900">{dept.matchScore}%</span>
                  </div>
                </div>
              </div>
              <Link to="/requests/1234/assign">
                <button className="bg-neutral-900 text-white px-6 py-3 rounded font-medium hover:bg-neutral-800">
                  {t("요청 보내기", "Send Request")}
                </button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("가장 빠른 가능 일정", "Earliest Available")}</p>
                <p className="text-sm font-medium text-neutral-900">{pick(dept.availability)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("현재 업무량", "Current Workload")}</p>
                <p className="text-sm font-medium text-neutral-900">{pick(dept.workload)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("평균 응답 시간", "Avg Response Time")}</p>
                <p className="text-sm font-medium text-neutral-900">{pick(dept.avgResponseTime)}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-neutral-500 mb-2">{t("추천 사유", "Recommendation Reasons")}</p>
              <ul className="space-y-1">
                {dept.reasons.map((reason, i) => (
                  <li key={i} className="text-sm text-neutral-700 flex items-start gap-2">
                    <span className="text-neutral-400">•</span>
                    <span>{pick(reason)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
