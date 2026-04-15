import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAppState } from "../appState";
import { localized, useLanguage } from '../i18n';
import { fromDateAndTime } from "../dateUtils";

export default function CreateRequest() {
  const { pick, t } = useLanguage();
  const navigate = useNavigate();
  const { createRequest } = useAppState();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");
  const [urgency, setUrgency] = useState<"low" | "medium" | "high" | "critical">("medium");
  const [participantCount, setParticipantCount] = useState("1");
  const [tagInput, setTagInput] = useState("");
  const [roleTags, setRoleTags] = useState<string[]>(["UI/UX", "Frontend"]);
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const departmentOptions = [
    localized('디자인', 'Design'),
    localized('엔지니어링', 'Engineering'),
    localized('마케팅', 'Marketing'),
    localized('애널리틱스', 'Analytics'),
    localized('프로덕트', 'Product'),
    localized('정보보안', 'IT Security'),
  ];

  const handleAddTag = () => {
    const nextTag = tagInput.trim();
    if (!nextTag || roleTags.includes(nextTag)) return;
    setRoleTags((prev) => [...prev, nextTag]);
    setTagInput("");
  };

  const handleSubmit = () => {
    const nextId = createRequest({
      title: title || t("새 협업 요청", "New Collaboration Request"),
      description: description || t("협업 요청 상세 내용", "Collaboration request details"),
      department: department || t("디자인", "Design"),
      urgency,
      roleTags,
      participantCount: Math.max(1, Number(participantCount) || 1),
      startDate: fromDateAndTime(startDate || "2026-04-15", startTime || "09:00"),
      endDate: fromDateAndTime(endDate || "2026-04-21", endTime || "18:00"),
    });

    navigate(`/requests/${nextId}`);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t('협업 요청 생성', 'Create Collaboration Request')}</h1>
        <p className="text-neutral-600 mt-1">{t('부서 간 협업을 위한 새 요청 제출', 'Submit a New Request for Cross-Department Work')}</p>
      </div>

      <div className="max-w-3xl">
        <div className="bg-white border-2 border-neutral-300 p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">{t('제목', 'Title')} *</label>
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                placeholder={t('협업 요청의 간단한 제목', 'A short title for your collaboration request')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">{t('설명', 'Description')} *</label>
              <textarea
                rows={6}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white resize-none"
                placeholder={t('필요한 도움에 대한 자세한 설명...', 'Describe the help you need in detail...')}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">{t('요청 부서', 'Request Department')} *</label>
                <select value={department} onChange={(event) => setDepartment(event.target.value)} className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white">
                  <option value="">{t('부서를 선택하세요', 'Select department')}</option>
                  {departmentOptions.map((department) => (
                    <option key={department.en}>{pick(department)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">{t('긴급도', 'Urgency')} *</label>
                <select value={urgency} onChange={(event) => setUrgency(event.target.value as "low" | "medium" | "high" | "critical")} className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white">
                  <option value="low">{t("낮음", "Low")}</option>
                  <option value="medium">{t("보통", "Medium")}</option>
                  <option value="high">{t("높음", "High")}</option>
                  <option value="critical">{t("긴급", "Critical")}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">{t('인원수', 'Participant Count')} *</label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={participantCount}
                  onChange={(event) => setParticipantCount(event.target.value)}
                  className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                  placeholder="1"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">{t('필요 역할(태그)', 'Required Roles (Tags)')}</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(event) => setTagInput(event.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                  placeholder={t('태그를 추가하세요 (예: Frontend, UI/UX, Backend)', 'Add tags (e.g. Frontend, UI/UX, Backend)')}
                />
                <button type="button" onClick={handleAddTag} className="px-6 py-3 border-2 border-neutral-300 rounded hover:bg-neutral-50">{t('추가', 'Add')}</button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {roleTags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-neutral-100 border border-neutral-300 text-sm">
                    {tag}
                    <button type="button" onClick={() => setRoleTags((prev) => prev.filter((item) => item !== tag))} className="ml-2">×</button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">{t('선호 일정', 'Preferred Schedule')}</label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs text-neutral-500">{t('시작 일시', 'Start Date & Time')}</label>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                    <input type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} className="px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs text-neutral-500">{t('종료 일시', 'End Date & Time')}</label>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} className="px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                    <input type="time" value={endTime} onChange={(event) => setEndTime(event.target.value)} className="px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-neutral-500 mt-2">
                {t(
                  '초기 희망 일정입니다. 최종 일정은 댓글을 통해 조율됩니다.',
                  'This is your initial preference. The final schedule will be coordinated through comments.'
                )}
              </p>
            </div>
          </div>

          <div className="flex gap-4 mt-8 pt-6 border-t-2 border-neutral-300">
            <Link to="/requests" className="flex-1">
              <button className="w-full px-6 py-3 border-2 border-neutral-300 rounded font-medium hover:bg-neutral-50">
                {t('취소', 'Cancel')}
              </button>
            </Link>
            <div className="flex-1">
              <button type="button" onClick={handleSubmit} className="w-full bg-neutral-900 text-white px-6 py-3 rounded font-medium hover:bg-neutral-800">
                {t('요청 제출', 'Submit Request')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
