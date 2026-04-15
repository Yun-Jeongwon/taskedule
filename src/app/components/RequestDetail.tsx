import { Link, Navigate, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n";
import { useAppState } from "../appState";
import { getApproxDurationParts, toDateTimeDisplay, toDateTimeLocal } from "../dateUtils";

export default function RequestDetail() {
  const navigate = useNavigate();
  const { id = "1234" } = useParams();
  const { pick, t } = useLanguage();
  const { getRequestById, getActiveProjectById, requestComments, updateRequest, deleteRequest, addRequestComment } = useAppState();
  const request = getRequestById(id);
  const [isEditing, setIsEditing] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");
  const [urgency, setUrgency] = useState<"low" | "medium" | "high" | "critical">("medium");
  const [participantCount, setParticipantCount] = useState("1");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [roleTags, setRoleTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [userRole, setUserRole] = useState<"employee" | "pm" | "admin">("employee");

  useEffect(() => {
    if (!request) return;
    setTitle(pick(request.title));
    setDescription(pick(request.description));
    setDepartment(pick(request.department));
    setUrgency(request.urgency);
    setParticipantCount(String(request.participantCount));
    setStartDate(toDateTimeLocal(request.startDate));
    setEndDate(toDateTimeLocal(request.endDate));
    setRoleTags(request.roleTags);
  }, [request, pick]);

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole") as "employee" | "pm" | "admin" | null;
    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  const linkedProject = id ? getActiveProjectById(id) : undefined;

  if (request?.status === "accepted" && linkedProject) {
    return <Navigate to={`/projects/${request.id}`} replace />;
  }

  if (!request) {
    return (
      <div className="p-8">
        <div className="mb-6">
          <Link to="/requests" className="text-sm text-neutral-600 hover:text-neutral-900">
            ← {t("보낸 요청으로 돌아가기", "Back to Sent Requests")}
          </Link>
        </div>
        <div className="max-w-3xl border-2 border-neutral-300 bg-white p-8">
          <h1 className="text-2xl font-bold text-neutral-900">{t("요청을 찾을 수 없습니다", "Request Not Found")}</h1>
          <p className="mt-2 text-sm text-neutral-600">
            {t("선택한 요청이 존재하지 않거나 더 이상 접근할 수 없습니다.", "The selected request does not exist or is no longer accessible.")}
          </p>
        </div>
      </div>
    );
  }

  const comments = requestComments[id] ?? [];
  const normalizeDateTime = (value: string) => (value.includes("+09:00") ? value : `${value}:00+09:00`);
  const durationParts = getApproxDurationParts(request.startDate, request.endDate);
  const approxDurationLabel =
    durationParts.weeks > 0 && durationParts.days > 0
      ? t(`${durationParts.weeks}주 ${durationParts.days}일`, `${durationParts.weeks} week${durationParts.weeks > 1 ? "s" : ""} ${durationParts.days} day${durationParts.days > 1 ? "s" : ""}`)
      : durationParts.weeks > 0
        ? t(`${durationParts.weeks}주`, `${durationParts.weeks} week${durationParts.weeks > 1 ? "s" : ""}`)
        : t(`${Math.max(1, durationParts.totalDays)}일`, `${Math.max(1, durationParts.totalDays)} day${Math.max(1, durationParts.totalDays) > 1 ? "s" : ""}`);

  const handleSave = () => {
    updateRequest(id, {
      title,
      description,
      department,
      urgency,
      roleTags,
      participantCount: Math.max(1, Number(participantCount) || 1),
      startDate: normalizeDateTime(startDate),
      endDate: normalizeDateTime(endDate),
    });
    setIsEditing(false);
  };

  const handleAddTag = () => {
    const nextTag = tagInput.trim();
    if (!nextTag || roleTags.includes(nextTag)) return;
    setRoleTags((prev) => [...prev, nextTag]);
    setTagInput("");
  };

  const handleComment = () => {
    addRequestComment(id, commentInput, userRole);
    setCommentInput("");
  };

  const handleDelete = () => {
    if (request.status !== "requested") return;
    deleteRequest(id);
    navigate("/requests");
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/requests" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← {t("보낸 요청으로 돌아가기", "Back to Sent Requests")}
        </Link>
      </div>

      <div className="max-w-5xl space-y-6">
        <div className="bg-white border-2 border-neutral-300 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-sm text-neutral-500">#{request.id}</span>
                <span className="px-3 py-1 bg-yellow-50 border border-yellow-600 text-yellow-900 text-xs font-medium">
                  {request.status === "requested" ? t("요청됨", "Requested") : t("수락됨", "Accepted")}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-neutral-900">{pick(request.title)}</h1>
            </div>
            <div className="flex items-center gap-2">
              {request.status === "requested" && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-4 py-2 border-2 border-red-300 text-red-700 rounded hover:bg-red-50"
                >
                  {t("삭제", "Delete")}
                </button>
              )}
              {request.status === "requested" && (
                <button
                  type="button"
                  onClick={() => setIsEditing((prev) => !prev)}
                  className="px-4 py-2 border-2 border-neutral-300 rounded hover:bg-neutral-50"
                >
                  {isEditing ? t("수정 닫기", "Close Edit") : t("수정", "Edit")}
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("요청 부서", "Request Department")}</p>
              <p className="text-sm font-medium text-neutral-900">{pick(request.department)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("지원 부서", "Support Department")}</p>
              <p className="text-sm font-medium text-neutral-900">{pick(request.targetDepartment)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("인원수", "Participant Count")}</p>
              <p className="text-sm font-medium text-neutral-900">{request.participantCount}명</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("필요 역할", "Required Roles")}</p>
              <div className="flex gap-1 flex-wrap">
                {request.roleTags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-neutral-100 border border-neutral-300 text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("긴급도", "Urgency")}</p>
              <p className="text-sm font-medium text-neutral-900">
                {request.urgency === "critical"
                  ? t("긴급", "Critical")
                  : request.urgency === "high"
                    ? t("높음", "High")
                    : request.urgency === "low"
                      ? t("낮음", "Low")
                      : t("보통", "Medium")}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("소요 기간", "Approx. Duration")}</p>
              <p className="text-sm font-medium text-neutral-900">{approxDurationLabel}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("시작 일시", "Start Date & Time")}</p>
              <p className="text-sm font-medium text-neutral-900">{toDateTimeDisplay(request.startDate)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">{t("종료 일시", "End Date & Time")}</p>
              <p className="text-sm font-medium text-neutral-900">{toDateTimeDisplay(request.endDate)}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-neutral-500 mb-2">{t("요청 상세 정보", "Request Details")}</p>
            <p className="text-sm text-neutral-700 leading-relaxed">{pick(request.description)}</p>
          </div>
        </div>

          {isEditing && (
            <div className="bg-white border-2 border-neutral-300 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">{t("요청 내용 수정", "Edit Request")}</h2>
                  <p className="text-xs text-neutral-500 mt-1">
                    {t("요청 생성 시 입력한 전체 항목을 수정할 수 있습니다", "You can edit all fields from the original request form")}
                  </p>
                </div>
                <button type="button" onClick={handleSave} className="px-4 py-2 border-2 border-neutral-300 rounded hover:bg-neutral-50">
                  {t("수정 완료", "Save Changes")}
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">{t("제목", "Title")}</label>
                  <input value={title} onChange={(event) => setTitle(event.target.value)} className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">{t("설명", "Description")}</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white resize-none"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">{t("요청 부서", "Request Department")}</label>
                    <input value={department} onChange={(event) => setDepartment(event.target.value)} className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">{t("긴급도", "Urgency")}</label>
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
                    <label className="block text-sm font-medium text-neutral-700 mb-2">{t("인원수", "Participant Count")}</label>
                    <input type="number" min={1} step={1} value={participantCount} onChange={(event) => setParticipantCount(event.target.value)} className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">{t("필요 역할(태그)", "Required Roles (Tags)")}</label>
                  <div className="flex gap-2 mb-2">
                    <input value={tagInput} onChange={(event) => setTagInput(event.target.value)} className="flex-1 px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                    <button type="button" onClick={handleAddTag} className="px-6 py-3 border-2 border-neutral-300 rounded hover:bg-neutral-50">{t("추가", "Add")}</button>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {roleTags.map((tag) => (
                      <span key={tag} className="px-3 py-2 bg-neutral-100 border border-neutral-300 text-sm">
                        {tag}
                        <button type="button" onClick={() => setRoleTags((prev) => prev.filter((item) => item !== tag))} className="ml-2">×</button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">{t("시작 날짜/시간", "Start Date/Time")}</label>
                    <input type="datetime-local" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">{t("종료 날짜/시간", "End Date/Time")}</label>
                    <input type="datetime-local" value={endDate} onChange={(event) => setEndDate(event.target.value)} className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white" />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("일정 조율 댓글", "Schedule Coordination Comments")}</h2>
            <div className="space-y-4 mb-6">
              {comments.map((comment, index) => (
                <div key={index} className="border-l-2 border-neutral-300 pl-4">
                  <div className="mb-2 rounded border border-neutral-200 bg-neutral-50 p-3">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-neutral-900">{pick(comment.author)}</p>
                      {comment.roleType && (
                        <span className="inline-flex items-center px-2 py-[0.35rem] border border-neutral-300 rounded-full text-[10px] leading-none text-neutral-700 bg-white">
                          {pick(comment.roleType)}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-neutral-600">
                      {[comment.dept ? pick(comment.dept) : "", comment.job ? pick(comment.job) : ""]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>
                  <p className="text-sm text-neutral-700">{pick(comment.text)}</p>
                </div>
              ))}
            </div>
            <textarea
              rows={3}
              value={commentInput}
              onChange={(event) => setCommentInput(event.target.value)}
              className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white resize-none mb-2"
              placeholder={t("일정 조율 댓글을 입력하세요...", "Write a scheduling comment...")}
            />
            <button type="button" onClick={handleComment} className="bg-neutral-900 text-white px-6 py-2 rounded hover:bg-neutral-800">
              {t("댓글 게시", "Post Comment")}
            </button>
          </div>
      </div>
    </div>
  );
}
