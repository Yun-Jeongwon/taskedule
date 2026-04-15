import { Link, Navigate, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { localized, useLanguage } from "../i18n";
import { useAppState } from "../appState";
import type { TeamMember } from "../mockData";
import { getApproxDurationParts, toDateTimeDisplay } from "../dateUtils";

export default function ReceivedRequestDetail() {
  const navigate = useNavigate();
  const { id = "1236" } = useParams();
  const { pick, t } = useLanguage();
  const { getRequestById, getActiveProjectById, requestComments, addRequestComment, acceptRequest } = useAppState();
  const request = getRequestById(id);
  const [userRole, setUserRole] = useState<"employee" | "pm" | "admin">("employee");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [commentInput, setCommentInput] = useState("");

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole") as "employee" | "pm" | "admin" | null;
    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  const assignableMembers: TeamMember[] = [
    {
      id: "m1",
      name: localized("김지수", "Kim Ji-su"),
      job: localized("시니어 디자이너", "Senior Designer"),
      department: localized("디자인", "Design"),
      roleType: localized("PM", "PM"),
      email: "jisoo.kim@company.com",
      employeeId: "DS-1182",
    },
    {
      id: "m2",
      name: localized("박민수", "Park Min-su"),
      job: localized("UX 디자이너", "UX Designer"),
      department: localized("디자인", "Design"),
      roleType: localized("사원", "Employee"),
      email: "minsu.park@company.com",
      employeeId: "DS-2044",
    },
    {
      id: "m3",
      name: localized("이서연", "Lee Seo-yeon"),
      job: localized("프로덕트 디자이너", "Product Designer"),
      department: localized("프로덕트", "Product"),
      roleType: localized("사원", "Employee"),
      email: "seoyeon.lee@company.com",
      employeeId: "PD-3055",
    },
  ];

  const isAccepted = request?.status === "accepted";
  const canAccept = userRole === "pm" && !isAccepted && selectedMembers.length > 0;
  const selectedCards = assignableMembers.filter((member) => selectedMembers.includes(member.id));
  const assignedCards = isAccepted ? request?.assignedMembers ?? [] : selectedCards;
  const isPm = userRole === "pm";
  const comments = requestComments[id] ?? [];
  const linkedProject = id ? getActiveProjectById(id) : undefined;
  const durationParts = request ? getApproxDurationParts(request.startDate, request.endDate) : { weeks: 0, days: 0, totalDays: 0 };
  const approxDurationLabel =
    durationParts.weeks > 0 && durationParts.days > 0
      ? t(`${durationParts.weeks}주 ${durationParts.days}일`, `${durationParts.weeks} week${durationParts.weeks > 1 ? "s" : ""} ${durationParts.days} day${durationParts.days > 1 ? "s" : ""}`)
      : durationParts.weeks > 0
        ? t(`${durationParts.weeks}주`, `${durationParts.weeks} week${durationParts.weeks > 1 ? "s" : ""}`)
        : t(`${Math.max(1, durationParts.totalDays)}일`, `${Math.max(1, durationParts.totalDays)} day${Math.max(1, durationParts.totalDays) > 1 ? "s" : ""}`);

  const toggleMember = (memberId: string) => {
    if (userRole !== "pm") return;
    setSelectedMembers((prev) =>
      prev.includes(memberId) ? prev.filter((id) => id !== memberId) : [...prev, memberId],
    );
  };

  if (request?.status === "accepted" && linkedProject) {
    return <Navigate to={`/projects/${request.id}`} replace />;
  }

  if (!request) {
    return (
      <div className="p-8">
        <div className="mb-6">
          <Link to="/received" className="text-sm text-neutral-600 hover:text-neutral-900">
            ← {t("받은 요청으로 돌아가기", "Back to Received Requests")}
          </Link>
        </div>
        <div className="max-w-3xl border-2 border-neutral-300 bg-white p-8">
          <h1 className="text-2xl font-bold text-neutral-900">{t("요청을 찾을 수 없습니다", "Request Not Found")}</h1>
          <p className="mt-2 text-sm text-neutral-600">
            {t("선택한 받은 요청이 존재하지 않거나 더 이상 접근할 수 없습니다.", "The selected received request does not exist or is no longer accessible.")}
          </p>
        </div>
      </div>
    );
  }

  const handleComment = () => {
    addRequestComment(id, commentInput, userRole);
    setCommentInput("");
  };

  const handleAccept = () => {
    acceptRequest(
      id,
      selectedCards,
    );
    navigate("/projects");
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/received" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← {t("받은 요청으로 돌아가기", "Back to Received Requests")}
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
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
              <div className="px-3 py-1 border border-neutral-300 text-xs">
                {isPm ? t("PM 전용 수락", "PM Only") : t("댓글 참여", "Comment Only")}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("요청 부서", "Request Department")}</p>
                <p className="text-sm font-medium text-neutral-900">{pick(request.department)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("지원 부서", "Support Department")}</p>
                <p className="text-sm font-medium text-neutral-900">{pick(request.targetDepartment)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("필요 역할", "Required Roles")}</p>
                <div className="flex gap-1 flex-wrap">
                  {request.roleTags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-neutral-100 border border-neutral-300 text-xs">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("요청 상세 정보", "Request Details")}</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("시작 일시", "Start Date & Time")}</p>
                <p className="text-sm text-neutral-900">
                  {toDateTimeDisplay(request.startDate)}
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("종료 일시", "End Date & Time")}</p>
                <p className="text-sm text-neutral-900">{toDateTimeDisplay(request.endDate)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("인원수", "Participant Count")}</p>
                <p className="text-sm text-neutral-900">{request.participantCount}명</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("긴급도", "Urgency")}</p>
                <p className="text-sm text-neutral-900">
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
                <p className="text-sm text-neutral-900">{approxDurationLabel}</p>
              </div>
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">{pick(request.description)}</p>
          </div>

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

        <div className="space-y-6">
          {isPm ? (
            <>
              {!isAccepted && (
                <div className="bg-white border-2 border-neutral-300 p-6">
                  <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("배정 가능한 팀원", "Assignable Team Members")}</h2>
                  <div className="space-y-3">
                    {assignableMembers.map((member) => {
                      const selected = selectedMembers.includes(member.id);
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => toggleMember(member.id)}
                          className={`w-full text-left p-4 border ${selected ? "border-green-600 bg-green-50" : "border-neutral-300"} hover:border-neutral-900`}
                        >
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
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="bg-white border-2 border-neutral-300 p-6">
                <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("배정된 인원", "Assigned Members")}</h2>
                <div className="space-y-2 mb-4">
                  {assignedCards.length > 0 ? assignedCards.map((member) => (
                    <div key={member.id} className="p-4 bg-neutral-50 border border-neutral-300">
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
                  )) : (
                    <p className="text-sm text-neutral-500">{t("아직 배정된 인원이 없습니다", "No assigned members yet")}</p>
                  )}
                </div>
                <div className="bg-neutral-50 border border-neutral-300 p-4 mb-4">
                  <p className="text-sm text-neutral-900">
                    {isAccepted
                      ? t("이미 수락되어 배정이 완료되었습니다", "This request has already been accepted and assigned")
                      : t("수락 후 즉시 확정", "Confirmed immediately after acceptance")}
                  </p>
                  <p className="text-xs text-neutral-600 mt-1">{t("수락하면 배정된 사람의 대시보드에 알림이 전송됩니다", "Once accepted, assigned members receive a dashboard notification")}</p>
                  <p className="text-xs text-neutral-600 mt-1">{t("전체 프로젝트에 반영됨 / 일정에 반영됨", "Reflected in all projects / reflected in calendar")}</p>
                </div>
                {!isAccepted && (
                  <button
                    disabled={!canAccept}
                    type="button"
                    onClick={handleAccept}
                    className={`w-full px-6 py-3 rounded font-medium ${canAccept ? "bg-neutral-900 text-white hover:bg-neutral-800" : "bg-neutral-300 text-neutral-500 cursor-not-allowed"}`}
                  >
                    {canAccept ? t("수락", "Accept") : t("팀원 배정 후 수락", "Assign members to accept")}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white border-2 border-neutral-300 p-6">
              <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("역할 안내", "Role Notice")}</h2>
              <p className="text-sm text-neutral-700">
                {t("사원은 댓글로 일정 조율에 참여할 수 있으며, 최종 수락은 PM만 가능합니다.", "Employees can join the schedule discussion through comments, and only PM can accept the request.")}
              </p>
              <p className="text-xs text-neutral-500 mt-3">
                {t("수락이 완료되면 해당 내용은 전체 프로젝트와 일정 탭에 바로 반영됩니다.", "After PM acceptance, the request is reflected immediately in all projects and calendar.")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
