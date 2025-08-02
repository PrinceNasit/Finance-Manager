import {
  Search,
  Bell,
  Plus,
  Landmark,
  ChevronRight,
  Globe,
} from "lucide-react";
import { useEffect, useState } from "react";
import AddNewAccountSidebar from "../Components/Recipients/AddNewAccountSidebar";
import { useDispatch, useSelector } from "react-redux";
import {
  getAccountsFromStore,
  getSidebarOpen,
  getUser,
} from "../Selectors/Selector";
import { AppDispatch } from "../Store/store";
import getAccounts from "../Store/Account/Actions/getAccounts";
import AccountCard from "../Components/Recipients/AccountCard";
import { useTranslation } from "react-i18next";

export default function Recipients() {
  const { t, i18n } = useTranslation();
  const [isAddSidebarOpen, setIsSidebarOpen] = useState(false);
  const isSidebarOpen = useSelector(getSidebarOpen);
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);
  const accounts = useSelector(getAccountsFromStore);
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsOpen(false);
  };
  useEffect(() => {
    if (user?.id) {
      dispatch(getAccounts(Number(user?.id)))
        .unwrap()
        .then(() => {
        });
    }
  }, [user?.id]);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div
      className={`h-screen transition delay-1000 ${
        isSidebarOpen ? "w-[81%]" : "w-[93%]"
      }`}
    >
      <AddNewAccountSidebar
        isSidebarOpen={isAddSidebarOpen}
        key={1}
        closeSidebar={closeSidebar}
        t={t}
      />
      <div className="w-[94.52%] mx-auto h-[7%] flex">
        <div className="w-[67%] h-full">
          <p className="h-[47%] w-full mt-[2%] mb-[0.5%] text-gray-900 text-md font-medium">
            {t("RECIPIENTS.TITLE")}
          </p>
          <p className="h-[53%] w-full text-gray-500 text-sm ">
            {t("RECIPIENTS.DESCRIPTION")}
          </p>
        </div>
        <div className="w-[33%] h-[72%] my-[2%] flex items-center justify-center text-center gap-[2%]">
          <div className="w-[13%]"></div>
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
          <div className="w-[62%]">
            <input
              type="button"
              className="w-[90%] rounded-lg cursor-pointer transition bg-black hover:bg-gray-100 delay-100 hover:text-black text-white text-sm font-bold py-[5%] px-[3%]"
              value={t("RECIPIENTS.ADD_BANK_BUTTON")}
              onClick={openSidebar}
            />
          </div>
        </div>
      </div>
      {/* <div className="w-[84.52%] h-[4.6%] ml-[2.8%] mt-[2%]">
        <div className="w-[51.81%] flex gap-[2%]">
          <div className="border gap-2 border-gray-200 inline-flex rounded-[10px] p-[2%] w-[67%] text-gray-400 h-[55%] text-sm">
            <Search size={20} />
            <input
              className="border-none outline-none bg-transparent w-full"
              type="text"
              placeholder={t("RECIPIENTS.SEARCH_PLACEHOLDER")}
              required
            />
          </div>
          <div className="border gap-2 border-gray-200 inline-flex rounded-[10px] p-[2%] w-[31%] text-gray-400 h-[55%] text-sm">
            <Plus size={20} strokeWidth={2} color="black" />
            <input
              className="border-none outline-none bg-transparent w-full text-black placeholder-black"
              type="text"
              placeholder={t("RECIPIENTS.ADD_RECIPIENT_PLACEHOLDER")}
              required
            />
          </div>
        </div>
      </div> */}
      <div className="h-[58%] w-[94.52%] mt-[3%] ml-[2.8%]">
        <div className="h-[87%] w-full border gap-2 border-gray-200 rounded-[11px]">
          <div className="w-[97%] h-[28%] flex justify-between mt-[1%] ml-[1%]">
            <h3 className="w-[90%] h-full font-semibold">
              {t("RECIPIENTS.YOUR_ACCOUNTS")}
            </h3>
            <div
              onClick={openSidebar}
              className="border border-gray-200 gap-[8%] cursor-pointer flex items-center justify-center rounded-[5px] w-[7%] px-[1%] py-auto text-gray-400 h-[30%] text-xs"
            >
              <Plus
                size={30}
                strokeWidth={2}
                className="my-auto"
                color="black"
              />
              <p className="border-none outline-none bg-transparent my-auto w-full text-black">
                {t("RECIPIENTS.ADD_ACCOUNT")}
              </p>
            </div>
          </div>
          <div>
            {accounts?.length > 0 ? (
              <div className="flex flex-wrap space-x-1 gap-[1%] w-[97%] ml-[1%] overflow-y-auto">
                {accounts.map((account) => (
                  <AccountCard
                    key={account.id}
                    id={account.id}
                    accountType={account.accountType}
                    balance={account.balance}
                    currency={account.currency}
                  />
                ))}
              </div>
            ) : (
              <div className="w-[97%] h-[42%] mt-[1%] ml-[0.8%] flex justify-between">
                <div className="w-[38%] h-full flex gap-[3%]">
                  <div className="w-[60px] mx-auto mt-[1%] h-[60px] rounded-full bg-gradient-to-b from-[#ECEFF3] to-white flex items-center justify-center">
                    <div className="h-[40px] w-[40px] rounded-full flex justify-center items-center shadow-lg bg-white">
                      <Landmark size={20} />
                    </div>
                  </div>
                  <p className="w-[79%] text-gray-900 mt-[6%] font-medium">
                    {t("RECIPIENTS.NO_ACCOUNTS_MESSAGE")}
                  </p>
                </div>
                <ChevronRight />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
