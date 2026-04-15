import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n";
import { useAppState } from "../appState";
import { getApproxDurationParts, toDateTimeDisplay } from "../dateUtils";

export default function ProjectDetail() {
  const { pick, t } = useLanguage();
  const navigate = useNavigate();
  const { id = "1235" } = useParams();
  const { getActiveProjectById, getRequestById, requestComments, addRequestComment, completeProject } = useAppState();
  const project = getActiveProjectById(id);
  const request = getRequestById(id);
  const [commentInput, setCommentInput] = useState("");
  const [userRole, setUserRole] = useState<"employee" | "pm" | "admin">("employee");

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole") as "employee" | "pm" | "admin" | null;
    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  if (!project) {
    return (
      <div className="p-8">
        <div className="mb-6">
          <Link to="/projects" className="text-sm text-neutral-600 hover:text-neutral-900">
            ← {t("전체 프로젝트로", "Back to All Projects")}
          </Link>
        </div>
        <div className="max-w-3xl border-2 border-neutral-300 bg-white p-8">
          <h1 className="text-2xl font-bold text-neutral-900">{t("프로젝트를 찾을 수 없습니다", "Project Not Found")}</h1>
          <p className="mt-2 text-sm text-neutral-600">
            {t("선택한 프로젝트가 현재 전체 프로젝트 목록에 없습니다.", "The selected project is not in the current all-projects list.")}
          </p>
        </div>
      </div>
    );
  }

  const progressState =
    project.progressStatus === "in_progress"
      ? {
          label: t("진행중", "In Progress"),
          className: "bg-blue-100 border-blue-600 text-blue-900",
        }
      : {
          label: t("수락됨", "Accepted"),
          className: "bg-blue-50 border-blue-600 text-blue-900",
        };

  const comments = requestComments[id] ?? [];
  const assignedMembers = request?.assignedMembers ?? [];
  const skills = request?.roleTags ?? [];
  const participatingDepartments = request
    ? Array.from(new Set([pick(request.department), pick(request.targetDepartment)].filter(Boolean))).join(", ")
    : pick(project.department);
  const startDateTime = request?.startDate ? toDateTimeDisplay(request.startDate) : project.startDate;
  const endDateTime = request?.endDate ? toDateTimeDisplay(request.endDate) : project.endDate;
  const durationParts = getApproxDurationParts(request?.startDate ?? project.startDate, request?.endDate ?? project.endDate);
  const approxDurationLabel =
    durationParts.weeks > 0 && durationParts.days > 0
      ? t(`${durationParts.weeks}주 ${durationParts.days}일`, `${durationParts.weeks} week${durationParts.weeks > 1 ? "s" : ""} ${durationParts.days} day${durationParts.days > 1 ? "s" : ""}`)
      : durationParts.weeks > 0
        ? t(`${durationParts.weeks}주`, `${durationParts.weeks} week${durationParts.weeks > 1 ? "s" : ""}`)
        : t(`${Math.max(1, durationParts.totalDays)}일`, `${Math.max(1, durationParts.totalDays)} day${Math.max(1, durationParts.totalDays) > 1 ? "s" : ""}`);
  const urgencyLabel =
    request?.urgency === "critical"
      ? t("긴급", "Critical")
      : request?.urgency === "high"
        ? t("높음", "High")
        : request?.urgency === "low"
          ? t("낮음", "Low")
          : t("보통", "Medium");

  const handleComplete = () => {
    completeProject(id);
    navigate(`/history/${id}`);
  };

  const handleComment = () => {
    addRequestComment(id, commentInput, userRole);
    setCommentInput("");
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/projects" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← {t("전체 프로젝트로", "Back to All Projects")}
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-sm text-neutral-500">#{project.id}</span>
                  <span className={`px-3 py-1 border text-xs font-medium ${progressState.className}`}>
                    {progressState.label}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-neutral-900">
                  {pick(project.title)}
                </h1>
              </div>
              {project.progressStatus === "in_progress" && (
                <button type="button" onClick={handleComplete} className="bg-neutral-900 text-white px-6 py-3 rounded font-medium hover:bg-neutral-800">
                  {t("완료로 표시", "Mark as Done")}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("참여 부서", "Participating Departments")}</p>
                <p className="text-sm font-medium text-neutral-900">{participatingDepartments}</p>
              </div>
              {request && (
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
              )}
            </div>
          </div>

          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">
              {t("요청 상세 정보", "Request Details")}
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("시작 일시", "Start Date & Time")}</p>
                <p className="text-sm font-medium text-neutral-900">{startDateTime}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("종료 일시", "End Date & Time")}</p>
                <p className="text-sm font-medium text-neutral-900">{endDateTime}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("참여 인원", "Participants")}</p>
                <p className="text-sm font-medium text-neutral-900">{project.participantCount}명</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("긴급도", "Urgency")}</p>
                <p className="text-sm font-medium text-neutral-900">{urgencyLabel}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("소요 기간", "Approx. Duration")}</p>
                <p className="text-sm font-medium text-neutral-900">{approxDurationLabel}</p>
              </div>
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">
              {pick(request?.description ?? project.description)}
            </p>
          </div>

          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">
              {t("일정 조율 댓글", "Schedule Coordination Comments")}
            </h2>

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

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                {t("댓글 작성", "Add Comment")}
              </label>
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

        <div className="space-y-6">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("배정된 인원", "Assigned Members")}</h2>
            <div className="space-y-3">
              {assignedMembers.length > 0 ? (
                assignedMembers.map((member, index) => (
                  <div key={member.id} className={`border border-neutral-300 p-4 ${index === 0 ? "bg-neutral-50" : ""}`}>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-neutral-900">{pick(member.name)}</p>
                      <span className="inline-flex items-center px-2 py-[0.35rem] border border-neutral-300 rounded-full text-[10px] leading-none text-neutral-700 bg-white">
                        {pick(member.roleType)}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-700 mt-1">{member.email}</p>
                    <p className="text-xs text-neutral-600 mt-1">
                      {pick(member.department)}, {pick(member.job)}
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-1">ID: {member.employeeId.replace(/^[A-Z]+-/, "")}</p>
                  </div>
                ))
              ) : (
                <div className="border border-neutral-300 p-4 bg-neutral-50">
                  <p className="text-sm text-neutral-600">
                    {t("아직 배정된 참여자 정보가 없습니다.", "There are no assigned participant details yet.")}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("수락 완료 상태", "Accepted Status")}</h2>
            <div className="space-y-3">
              <div className="p-3 border border-neutral-300 bg-neutral-50">
                <p className="text-sm font-medium text-neutral-900">
                  {t("이미 수락되어 참여 인원이 확정되었습니다", "This request has already been accepted and the assigned members are fixed")}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  {t("수락 전 상세와 동일한 내용을 유지하되, 팀원 배정 및 수정은 더 이상 변경할 수 없습니다.", "The detail keeps the same request information as before acceptance, but member assignment and edits are no longer available.")}
                </p>
              </div>
              <div className="p-3 border border-neutral-300">
                <p className="text-sm font-medium text-neutral-900">{t("반영 상태", "Reflection Status")}</p>
                <p className="text-xs text-neutral-500 mt-1">
                  {t("전체 프로젝트와 일정 탭에 반영된 상태입니다.", "This item has already been reflected in all projects and calendar.")}
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("필요 역할", "Required Roles")}</p>
                <div className="flex gap-1 flex-wrap">
                  {skills.length > 0 ? (
                    skills.map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-neutral-100 border border-neutral-300 text-xs">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="px-2 py-1 bg-neutral-100 border border-neutral-300 text-xs">
                      {t("협업", "Collaboration")}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
