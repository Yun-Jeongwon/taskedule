import RequestTable from "./RequestTable";
import { sortRequests } from "../mockData";
import { useLanguage } from "../i18n";
import { useAppState } from "../appState";

export default function ReceivedRequestList() {
  const { t } = useLanguage();
  const { receivedRequests } = useAppState();

  return (
    <RequestTable
      requests={sortRequests(receivedRequests)}
      title={t("받은 요청", "Received Requests")}
      subtitle={t("내가 받은 협업 요청 목록", "A list of collaboration requests you received")}
      detailBasePath="/received"
    />
  );
}
