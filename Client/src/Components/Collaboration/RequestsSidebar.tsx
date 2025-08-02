import { X } from "lucide-react";
import { useState } from "react";
import RequestCard from "./RequestCard";
import { TFunction } from "i18next";

interface ApprovalRequest {
  id: number;
  userId: number;
  ApproverId: number;
  transaction: {
    category: string;
    amount: number;
  };
  user: {
    id: number;
    name: string;
  };
  transactionId: number;
  reason: string | null;
  status: string;
}

export default function RequestsSidebar({
  isSidebarOpen,
  closeSidebar,
  approvalRequests,
  t,
}: {
  isSidebarOpen: boolean;
  closeSidebar: () => void;
  approvalRequests: ApprovalRequest[];
  t: TFunction<"translation", undefined>;
}) {
  const [selectedStatus, setSelectedStatus] = useState("all");

  const filteredRequests = approvalRequests.filter((request) => {
    if (selectedStatus === "all") return true;
    return request.status.toLowerCase() === selectedStatus;
  });

  return (
    <div
      className={`fixed inset-0 z-50 ${
        isSidebarOpen ? "block" : "hidden"
      } transition delay-100`}
    >
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={closeSidebar}
      ></div>

      <div className="fixed right-0 top-0 h-full w-[25%] border border-gray-100 bg-white shadow-xl">
        <div className="flex justify-between h-full flex-col">
          <div className="h-[93%]">
            <div className="w-full h-[8%] flex justify-between items-center p-[2%]">
              <p className="w-[61%] ml-[4%] h-[35%] font-medium text-lg">
                {t("REQUESTS.APPROVAL_REQUESTS")}
              </p>
              <button
                onClick={closeSidebar}
                className="p-2 border mt-[6%] rounded-full cursor-pointer bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">{t("REQUESTS.ALL_REQUESTS")}</option>
                <option value="pending">{t("REQUESTS.PENDING")}</option>
                <option value="approved">{t("REQUESTS.APPROVED")}</option>
                <option value="rejected">{t("REQUESTS.REJECTED")}</option>
              </select>
            </div>

            <div className="h-full overflow-y-auto p-2">
              {filteredRequests.length > 0 ? (
                filteredRequests.map((request) => (
                  <RequestCard key={request.id} request={request} t={t} />
                ))
              ) : (
                <p className="text-center text-gray-500 mt-5">
                  {t("REQUESTS.NO_REQUESTS_FOUND")}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
