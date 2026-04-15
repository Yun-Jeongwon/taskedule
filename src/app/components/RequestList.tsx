import RequestTable from "./RequestTable";
import { sortRequests } from "../mockData";
import { useLanguage } from "../i18n";
import { useAppState } from "../appState";

export default function RequestList() {
  const { t } = useLanguage();
  const { sentRequests } = useAppState();

  return (
    <RequestTable
      requests={sortRequests(sentRequests)}
      title={t("보낸 요청", "Sent Requests")}
      subtitle={t("내가 보낸 협업 요청 목록", "A list of collaboration requests you sent")}
      detailBasePath="/requests"
    />
  );
}
