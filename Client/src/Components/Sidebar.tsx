import {
  Box,
  ChevronLeft,
  HouseIcon,
  Banknote,
  RefreshCcwDot,
  Users,
  UserRoundPen,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { FINANCE_APP, LOGO, MAIN } from "../Constant/Constant";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getSidebarOpen, getUser } from "../Selectors/Selector";
import { AppDispatch } from "../Store/store";
import { logout, setSidebar } from "../Store/Auth/authSlice";
import { useTranslation } from "react-i18next";

export default function Sidebar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const user = useSelector(getUser);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const curPage = location.pathname.substring(1);
  const [page, setPage] = useState(t(`SIDEBAR.${curPage.toUpperCase()}`));
  useEffect(() => {
    setPage(t(`SIDEBAR.${curPage.toUpperCase()}`));
  }, [curPage, i18n.language]);
  const [showPopup, setShowPopup] = useState(false);
  const isSidebarOpen = useSelector(getSidebarOpen);
  const handleLogout = () => {
    dispatch(logout(""));
    navigate("/login");
  };
  const MainItems = [
    { name: t("SIDEBAR.DASHBOARD"), url: "/dashboard", icon: HouseIcon },
    { name: t("SIDEBAR.BUDGET"), url: "/budget", icon: Banknote },
    { name: t("SIDEBAR.COLLABORATIONS"), url: "/collaborations", icon: Users },
    {
      name: t("SIDEBAR.TRANSACTIONS"),
      url: "/transactions",
      icon: RefreshCcwDot,
    },
    { name: t("SIDEBAR.RECIPIENTS"), url: "/recipients", icon: Users },
  ];

  return (
    <div
      className={`bg-gray-200 h-screen transition-all duration-300 ease-in-out ${
        isSidebarOpen ? "w-[19%]" : "w-[7%] flex flex-col items-center"
      }`}
    >
      <div className="flex justify-between items-center h-[8.9%] px-4">
        <div className="flex gap-2 items-center">
          <Box strokeWidth={2} size={isSidebarOpen ? "45" : "35"} />
          {isSidebarOpen && (
            <div className="flex flex-col">
              <h3 className="font-bold">{LOGO}</h3>
              <p className="text-xs">{FINANCE_APP}</p>
            </div>
          )}
        </div>
        <div
          onClick={() => dispatch(setSidebar(!isSidebarOpen))}
          className="cursor-pointer rounded-full w-8 h-8 bg-white flex items-center justify-center shadow-md"
        >
          {isSidebarOpen ? (
            <ChevronLeft size={20} />
          ) : (
            <ChevronRight size={20} />
          )}
        </div>
      </div>
      <div className="w-full mt-6 px-4 h-[42%]">
        <p className="text-sm text-gray-400">{MAIN}</p>
        <div className="w-full flex flex-col items-center mt-2">
          {MainItems.map((item) => (
            <Link to={item.url} key={item.url} className="w-full">
              <div
                className={`flex items-center p-3 rounded-md cursor-pointer transition-all duration-300 ease-in-out ${
                  isSidebarOpen ? "w-full px-4" : "justify-center mx-2"
                } ${
                  page.toLowerCase() === item.name.toLowerCase()
                    ? "bg-white text-black font-bold"
                    : "text-gray-400 hover:bg-gray-300"
                }`}
                onClick={() => setPage(item.name.toLowerCase())}
              >
                <item.icon size={24} />
                {isSidebarOpen && <span className="ml-2">{item.name}</span>}
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="w-full mt-8 px-4 h-[25%]">
        {/* <p className="text-sm text-gray-400">{OTHER}</p>
        <div className="w-full flex flex-col items-center mt-2">
          {otherItems.map((item) => (
            <div
              key={item.url}
              className={`flex items-center p-3 rounded-md cursor-pointer transition-all duration-300 ease-in-out ${
                isSidebarOpen ? "w-full px-4" : "justify-center mx-2"
              } ${
                page === item.name
                  ? "bg-white text-black font-bold"
                  : "text-gray-400 hover:bg-gray-300"
              }`}
              onClick={() => setPage(item.name)}
            >
              <item.icon size={24} />
              {isSidebarOpen && <span className="ml-2">{item.name}</span>}
            </div>
          ))}
        </div> */}
      </div>
      <div className="w-full mt-[10%] h-[10%] px-4 relative">
        <div
          className="flex items-center p-3 rounded-md bg-white shadow-md cursor-pointer justify-between"
          onClick={() => setShowPopup(!showPopup)}
        >
          <div className="flex items-center gap-2">
            <UserRoundPen size={40} />
            {isSidebarOpen && (
              <div>
                <h3 className="font-bold">{user?.name}</h3>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
            )}
          </div>
          {isSidebarOpen && <ChevronRight size={20} />}
        </div>
        {showPopup && (
          <div
            className={`absolute bottom-17 right-4 bg-white shadow-md rounded-md p-2 ${
              isSidebarOpen ? "w-40" : "w-20"
            }`}
          >
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 p-2 text-red-600 hover:bg-gray-100 rounded-md"
            >
              <LogOut size={20} /> {isSidebarOpen && t("SIDEBAR.LOGOUT")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
