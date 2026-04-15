import { Link, useParams } from "react-router";
import { useLanguage } from "../i18n";
import { useAppState } from "../appState";

export default function HistoryDetail() {
  const { id = "1230" } = useParams();
  const { pick, t } = useLanguage();
  const { getCompletedProjectById, getRequestById } = useAppState();
  const project = getCompletedProjectById(id);
  const linkedRequest = getRequestById(id);
  const participatingDepartments = linkedRequest
    ? Array.from(new Set([pick(linkedRequest.department), pick(linkedRequest.targetDepartment)].filter(Boolean))).join(", ")
    : pick(project?.department ?? "");

  if (!project) {
    return (
      <div className="p-8">
        <div className="mb-6">
          <Link to="/history" className="text-sm text-neutral-600 hover:text-neutral-900">
            ← {t("히스토리로 돌아가기", "Back to History")}
          </Link>
        </div>
        <div className="max-w-3xl border-2 border-neutral-300 bg-white p-8">
          <h1 className="text-2xl font-bold text-neutral-900">{t("히스토리 항목을 찾을 수 없습니다", "History Entry Not Found")}</h1>
          <p className="mt-2 text-sm text-neutral-600">
            {t("선택한 완료 프로젝트가 존재하지 않거나 더 이상 접근할 수 없습니다.", "The selected completed project does not exist or is no longer accessible.")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/history" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← {t("히스토리로 돌아가기", "Back to History")}
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-sm text-neutral-500">#{project.id}</span>
                  <span className="px-3 py-1 bg-neutral-100 border border-neutral-400 text-neutral-800 text-xs font-medium">
                    {t("완료됨", "Completed")}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-neutral-900">{pick(project.title)}</h1>
              </div>
              <div className="px-3 py-1 border border-neutral-300 text-xs">
                {t("조회 전용", "Read only")}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("참여 부서", "Participating Departments")}</p>
                <p className="text-sm font-medium text-neutral-900">{participatingDepartments}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("내 역할", "Your Role")}</p>
                <p className="text-sm font-medium text-neutral-900">{pick(project.projectRole)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("참여 인원", "Participants")}</p>
                <p className="text-sm font-medium text-neutral-900">{project.participantCount}명</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("완료 프로젝트 정보", "Completed Project Information")}</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("시작일", "Start Date")}</p>
                <p className="text-sm text-neutral-900">{project.startDate}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{t("종료일", "End Date")}</p>
                <p className="text-sm text-neutral-900">{project.endDate}</p>
              </div>
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">{pick(project.description)}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">{t("상태", "Status")}</h2>
            <div className="space-y-3">
              <div className="p-3 border border-neutral-300 bg-neutral-50">
                <p className="text-sm font-medium text-neutral-900">{t("완료됨", "Completed")}</p>
                <p className="text-xs text-neutral-500 mt-1">
                  {t("이미 종료된 프로젝트이므로 수정이나 완료 처리는 제공되지 않습니다.", "This project is already finished, so no edit or complete action is provided.")}
                </p>
              </div>
              <div className="p-3 border border-neutral-300">
                <p className="text-sm font-medium text-neutral-900">{t("히스토리 전용 데이터", "History-only data")}</p>
                <p className="text-xs text-neutral-500 mt-1">
                  {t("전체 프로젝트 탭과 분리된 완료 데이터입니다.", "This completed data is separated from the all-projects tab.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
