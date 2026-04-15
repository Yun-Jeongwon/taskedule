import { Link } from "react-router";
import { useState } from "react";
import { localized, useLanguage } from "../i18n";

export default function PMAssignment() {
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const { pick, t } = useLanguage();

  const candidates = [
    {
      id: "1",
      name: localized("김지수", "Kim Ji-su"),
      role: localized("선임 UI/UX 디자이너", "Senior UI/UX Designer"),
      workload: localized("보통", "Medium"),
      availability: localized("가능", "Available"),
      skills: ["UI/UX", "Frontend", "Figma"],
      currentProjects: 3,
      completionRate: "95%",
    },
    {
      id: "2",
      name: localized("박민수", "Park Min-su"),
      role: localized("UX 디자이너", "UX Designer"),
      workload: localized("낮음", "Low"),
      availability: localized("가능", "Available"),
      skills: ["UI/UX", "Research", "Prototyping"],
      currentProjects: 2,
      completionRate: "92%",
    },
    {
      id: "3",
      name: localized("이서연", "Lee Seo-yeon"),
      role: localized("프로덕트 디자이너", "Product Designer"),
      workload: localized("높음", "High"),
      availability: localized("부분 가능", "Partially Available"),
      skills: ["UI/UX", "Product Strategy"],
      currentProjects: 5,
      completionRate: "88%",
    },
  ];

  const toggleMember = (id: string) => {
    setSelectedMembers((prev) =>
      prev.includes(id) ? prev.filter((memberId) => memberId !== id) : [...prev, id],
    );
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/requests/1234" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← {t("요청으로 돌아가기", "Back to Request")}
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("팀원 배정", "Team Assignment")}</h1>
        <p className="text-neutral-600 mt-1">
          {t("PM 배정 - 요청 #1234", "PM Assignment - Request #1234")}
        </p>
      </div>

      <div className="bg-white border-2 border-neutral-300 p-6 mb-6">
        <h2 className="text-lg font-bold text-neutral-900 mb-1">
          {t("협업 요청 요약", "Incoming Request Summary")}
        </h2>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-neutral-500 mb-1">{t("제목", "Title")}</p>
            <p className="text-sm font-medium text-neutral-900">
              {t("웹사이트 리디자인 지원", "Website Redesign Support")}
            </p>
          </div>
          <div>
            <p className="text-xs text-neutral-500 mb-1">{t("요청자", "Requester")}</p>
            <p className="text-sm font-medium text-neutral-900">
              {t("홍길동 (엔지니어링)", "Hong Gil-dong (Engineering)")}
            </p>
          </div>
          <div>
            <p className="text-xs text-neutral-500 mb-1">{t("필요 스킬", "Required Skills")}</p>
            <div className="flex gap-1 flex-wrap">
              <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-xs">UI/UX</span>
              <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-xs">Frontend</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-neutral-500 mb-1">{t("선호 일정", "Preferred Schedule")}</p>
            <p className="text-sm font-medium text-neutral-900">
              {t("4월 15일, 오후 2시", "April 15 at 2:00 PM")}
            </p>
          </div>
        </div>
      </div>

      {selectedMembers.length > 0 && (
        <div className="bg-green-50 border-2 border-green-600 p-6 mb-6">
          <h2 className="text-lg font-bold text-neutral-900 mb-1">
            {t("선택된 팀원", "Selected Team Members")}
          </h2>
          <div className="flex gap-2 flex-wrap mb-4">
            {selectedMembers.map((id) => {
              const member = candidates.find((candidate) => candidate.id === id);
              return member ? (
                <div key={id} className="px-3 py-2 bg-white border border-green-600 rounded flex items-center gap-2">
                  <span className="text-sm font-medium">{pick(member.name)}</span>
                  <button onClick={() => toggleMember(id)} className="text-neutral-600 hover:text-neutral-900">
                    ×
                  </button>
                </div>
              ) : null;
            })}
          </div>
          <Link to="/requests/1234">
            <button className="bg-neutral-900 text-white px-6 py-3 rounded font-medium hover:bg-neutral-800">
              {t("배정 완료", "Confirm Assignment")}
            </button>
          </Link>
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900 mb-1">
          {t("부서 팀원 목록", "Department Team Members")}
        </h2>
        {candidates.map((candidate) => (
          <div
            key={candidate.id}
            className={`bg-white border-2 p-6 cursor-pointer transition-all ${
              selectedMembers.includes(candidate.id)
                ? "border-green-600 bg-green-50"
                : "border-neutral-300 hover:border-neutral-900"
            }`}
            onClick={() => toggleMember(candidate.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-4 flex-1">
                <div className="w-16 h-16 bg-neutral-300 rounded-full flex-shrink-0 flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={selectedMembers.includes(candidate.id)}
                    onChange={() => {}}
                    className="w-5 h-5"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-neutral-900">{pick(candidate.name)}</h3>
                  <p className="text-sm text-neutral-600 mb-3">{pick(candidate.role)}</p>

                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">{t("업무량", "Workload")}</p>
                      <p className="text-sm font-medium text-neutral-900">{pick(candidate.workload)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">{t("가용성", "Availability")}</p>
                      <p className="text-sm font-medium text-neutral-900">{pick(candidate.availability)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">{t("현재 프로젝트", "Current Projects")}</p>
                      <p className="text-sm font-medium text-neutral-900">{candidate.currentProjects}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">{t("완료율", "Completion Rate")}</p>
                      <p className="text-sm font-medium text-neutral-900">{candidate.completionRate}</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <p className="text-xs text-neutral-500 mb-1">{t("스킬", "Skills")}</p>
                    <div className="flex gap-1 flex-wrap">
                      {candidate.skills.map((skill) => (
                        <span key={skill} className="px-2 py-1 bg-neutral-100 border border-neutral-300 text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`px-4 py-2 border-2 rounded font-medium ${
                  selectedMembers.includes(candidate.id)
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-neutral-900 border-neutral-300"
                }`}
              >
                {selectedMembers.includes(candidate.id) ? `✓ ${t("선택됨", "Selected")}` : t("선택", "Select")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
