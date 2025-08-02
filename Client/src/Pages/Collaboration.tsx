import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getApprovalRequestsFromStore,
  getCollaborationFromStore,
  getPendingRequestCounts,
  getSidebarOpen,
  getUser,
  getUsersNotInGroups,
} from "../Selectors/Selector";
import { Bell, Globe } from "lucide-react";
import AddCollaborationSidebar from "../Components/Collaboration/AddCollaborationSidebar";
import { AppDispatch } from "../Store/store";
import CollaborationCard from "../Components/Collaboration/CollaborationCard";
import getCollaboration from "../Store/Collaboration/Actions/GetCollaboration";
import getUsersAvailable from "../Store/Collaboration/Actions/GetUsersAvailable";
import getApprovalRequests from "../Store/Collaboration/Actions/GetApprovalRequests";
import RequestsSidebar from "../Components/Collaboration/RequestsSidebar";
import { useTranslation } from "react-i18next";

interface ApprovalRequest {
  id: number;
  userId: number;
  ApproverId: number;
  transactionId: number;
  reason: string | null;
  status: string;
  transaction: {
    category: string;
    amount: number;
  };
  user: {
    id: number;
    name: string;
  };
}
export default function Collaboration() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);
  const users = useSelector(getUsersNotInGroups);
  const collaborations = useSelector(getCollaborationFromStore);
  const isSidebarOpen = useSelector(getSidebarOpen);
  const [approvalRequests, setApprovalRequests] = useState<ApprovalRequest[]>(
    []
  );
  const requests = useSelector(getApprovalRequestsFromStore);
  const requestCounts = useSelector(getPendingRequestCounts);
  const [pendingRequests, setPendingRequests] = useState<number>(0);
  const [isAddSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isRequestsSidebarOpen, setIsRequestsSidebarOpen] = useState(false);
  const openRequestsSidebar = () => setIsRequestsSidebarOpen(true);
  const closeRequestsSidebar = () => setIsRequestsSidebarOpen(false);
  const openAddSidebar = () => setIsSidebarOpen(true);
  const closeAddSidebar = () => setIsSidebarOpen(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsOpen(false);
  };
  useEffect(() => {
    setApprovalRequests(requests);
    setPendingRequests(requestCounts);
  }, [requests.length, requests, dispatch, requestCounts]);

  useEffect(() => {
    if (user?.id) {
      dispatch(getCollaboration(Number(user?.id)));
      dispatch(getUsersAvailable());
      dispatch(getApprovalRequests(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
            setApprovalRequests(data.requests);
            setPendingRequests(data.pendingRequestCount);
          }
        });
    }
  }, [user?.id]);
  return (
    <div
      className={`h-screen transition delay-1000 ${
        isSidebarOpen ? "w-[81%]" : "w-[93%]"
      }`}
    >
      <AddCollaborationSidebar
        isSidebarOpen={isAddSidebarOpen}
        closeSidebar={closeAddSidebar}
        t={t}
      />
      <RequestsSidebar
        isSidebarOpen={isRequestsSidebarOpen}
        closeSidebar={closeRequestsSidebar}
        approvalRequests={approvalRequests}
        t={t}
      />
      <div className="w-[94.52%] mx-auto h-[6%] flex">
        <div className="w-[67%] h-full">
          <p className="h-[47%] text-gray-900 w-full mt-[2%] mb-[0.9%] text-lg font-bold">
            {t("COLLABORATION.TITLE")}
          </p>
          <p className="h-[53%] w-full text-gray-500 text-sm ">
            {t("COLLABORATION.DESCRIPTION")}
          </p>
        </div>
        <div className="w-[38%] h-[72%] my-[2%] flex items-center justify-center text-center gap-[2%]">
          <div className="relative w-[13%] mr-[13%] mb-[3%] h-full inline-block text-left">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 px-4 py-2 border rounded-md shadow-sm bg-white hover:bg-gray-100 transition"
            >
              <Globe className="w-5 h-5 text-gray-600" />
              <span className="capitalize">{i18n.language}</span>
            </button>

            {isOpen && (
              <div className="absolute mt-2 w-36 bg-white border rounded-md shadow-lg z-10">
                <ul className="py-2">
                  <li
                    className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleLanguageChange("en")}
                  >
                    🇺🇸 English
                  </li>
                  <li
                    className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleLanguageChange("gu")}
                  >
                    🇮🇳 ગુજરાતી
                  </li>
                  <li
                    className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleLanguageChange("hi")}
                  >
                    🇮🇳 हिन्दी
                  </li>
                </ul>
              </div>
            )}
          </div>
          <div
            className="w-[13%] h-full relative flex items-center justify-center cursor-pointer"
            onClick={openRequestsSidebar}
          >
            <Bell className="text-gray-700" size={24} />
            {pendingRequests > 0 && (
              <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {pendingRequests}
              </span>
            )}
          </div>

          <div className="w-[62%]">
            <input
              type="button"
              className="w-[90%] rounded-lg cursor-pointer transition bg-black hover:bg-gray-100 delay-100 hover:text-black text-white text-sm font-bold py-[5%] px-[3%]"
              value={t("COLLABORATION.ADD_GROUP")}
              onClick={openAddSidebar}
            />
          </div>
        </div>
      </div>
      <hr className="mt-[3%] w-[96%] mx-auto text-gray-200" />

      <div className="w-[94%] mx-auto mt-[2%] flex flex-wrap space-x-2">
        {collaborations.map((group) => {
          return (
            <CollaborationCard
              key={group.id}
              id={group.id}
              name={group.name}
              role={group.created_by.id === user?.id ? "admin" : "member"}
              createdBy={group.created_by.name}
              createdAt={group.createdAt}
              users={users}
              t={t}
            />
          );
        })}
      </div>
    </div>
  );
}
