import {
  Bell,
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
  Globe,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import AddNewTransactionSidebar from "../Components/Transaction/AddNewTransactionSidebar";
import { useDispatch, useSelector } from "react-redux";
import {
  getFilters,
  getSidebarOpen,
  getTransactionsFromStore,
  getUser,
} from "../Selectors/Selector";
import { AppDispatch } from "../Store/store";
import getTransactions from "../Store/Transaction/Actions/GetTransactions";
import filterTransactions from "../Store/Transaction/Actions/FilterTransactions";
import getAccounts from "../Store/Account/Actions/getAccounts";
import { setFilters } from "../Store/Transaction/transactionSlice";
import TransactionTable from "../Components/Transaction/TransactionTable";
import { exportToPDF } from "../Export";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTranslation } from "react-i18next";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
interface Account {
  id: number;
  accountType: string;
  balance: number;
  currency: string;
}
export default function Transactions() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const isSidebarOpen = useSelector(getSidebarOpen);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isAddSidebarOpen, setIsAddSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([
    null,
    null,
  ]);
  const [startDate, endDate] = dateRange;
  const openSidebar = () => setIsAddSidebarOpen(true);
  const closeSidebar = () => setIsAddSidebarOpen(false);
  const filters = useSelector(getFilters);
  const transactions = useSelector(getTransactionsFromStore);
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsOpen(false);
  };
  useEffect(() => {
    if (startDate && endDate) {
      dispatch(
        setFilters({
          fromDate: startDate.toISOString(),
          toDate: endDate.toISOString(),
        })
      );
    } else if (startDate) {
      dispatch(
        setFilters({
          fromDate: startDate.toISOString(),
        })
      );
    } else if (endDate) {
      dispatch(
        setFilters({
          toDate: endDate.toISOString(),
        })
      );
    } else dispatch(setFilters({ fromDate: "", toDate: "" }));
  }, [startDate, endDate]);

  const accountName =
    filters.accountId == 0
      ? "All Accounts"
      : accounts.find((account) => account.id === filters.accountId)
          ?.accountType;
  useEffect(() => {
    if (user?.id) {
      dispatch(getTransactions(user?.id))
        .unwrap()
        .then(() => {});
      dispatch(getAccounts(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
            setAccounts(data.accounts);
          }
        });
    }
  }, [user?.id]);

  useEffect(() => {
    if (user?.id) {
      dispatch(
        filterTransactions({
          userId: Number(user?.id),
        })
      )
        .unwrap()
        .then(() => {});
    }
  }, [filters]);

  return (
    <div
      className={`h-screen transition delay-1000 ${
        isSidebarOpen ? "w-[81%]" : "w-[93%]"
      }`}
    >
      <AddNewTransactionSidebar
        isSidebarOpen={isAddSidebarOpen}
        closeSidebar={closeSidebar}
        t={t}
        key={new Date().toLocaleString()}
      />
      <div className="w-[94.52%] mx-auto h-[6%] flex">
        <ToastContainer />
        <div className="w-[67%] h-full">
          <p className="h-[47%] text-gray-900 w-full mt-[2%] mb-[0.9%] text-lg font-bold">
            {t("TRANSACTIONS.TITLE")}
          </p>
          <p className="h-[53%] w-full text-gray-500 text-sm ">
            {t("TRANSACTIONS.DESCRIPTION")}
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
              value={t("TRANSACTIONS.ADD_TRANSACTION")}
              onClick={openSidebar}
            />
          </div>
        </div>
      </div> 

      <div className="w-[94.52%] mx-auto h-[6%] flex mt-[4%]">
        <div className="w-[71%] h-full z-0">
          <div className="w-[47%] h-[51%] flex gap-[2%]">
            <p className="text-gray-900 font-medium inline-flex ">
              {filters.accountId == 0
                ? "All Accounts"
                : accounts.find((account) => account.id === filters.accountId)
                    ?.accountType}
            </p>
            <div className="flex gap-1">
              <div
                onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                className="cursor-pointer w-6 h-6 border border-gray-100 rounded-full p-1 bg-white flex items-center justify-center relative"
              >
                {isAccountDropdownOpen ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown />
                )}
              </div>
              {isAccountDropdownOpen && (
                <div className=" top-full h-30 overflow-y-auto  border border-gray-100 bg-white shadow-md rounded-md z-10">
                  <div
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer bg-white text-sm"
                    onClick={() => dispatch(setFilters({ accountId: 0 }))}
                  >
                    {t("TRANSACTIONS.ALL_ACCOUNTS")}
                  </div>
                  {accounts.map((account) => (
                    <div
                      key={account.id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer bg-white text-sm"
                      onClick={() =>
                        dispatch(setFilters({ accountId: Number(account.id) }))
                      }
                    >
                      {account.accountType}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="w-[100%] z-0 h-[48%] mt-[0.4%] text-gray-500 text-sm ">
            {t("TRANSACTIONS.MANAGE_TRANSACTIONS")}
          </div>
        </div>
        <div className="h-[80%] z-0 mt-[1.5%] w-[29%] flex items-center justify-center text-center gap-[2%]">
          <div className="w-[60%] bg-white h-full z-20 border border-gray-300 flex items-center rounded-md shadow-sm px-2 relative">
            <Calendar size={14} className="text-gray-500 mr-1 shrink-0" />
            <DatePicker
              selectsRange
              startDate={startDate}
              endDate={endDate}
              onChange={(update) => setDateRange(update)}
              className="text-gray-600 font-medium w-full outline-none text-xs"
              placeholderText={t("TRANSACTIONS.SELECT_DATE_RANGE")}
              popperPlacement="top-start"
            />
          </div>
          <div className="w-[33%] bg-white h-full border border-gray-100 items-center justify-center flex rounded-md shadow-md">
            <Download size={18} />
            <p
              className="text-gray-700 cursor-pointer font-medium w-[69%] my-auto sticky text-sm"
              onClick={() => {
                transactions?.length === 0
                  ? toast.error("No transactions to export", {
                      autoClose: 3000,
                      closeOnClick: true,
                    })
                  : exportToPDF(
                      transactions,
                      filters.selectedColumns,
                      String(user?.name),
                      String(accountName)
                    );
              }}
            >
              {t("TRANSACTIONS.EXPORT")}
            </p>
          </div>
        </div>
      </div>
      <TransactionTable t={t} />
    </div>
  );
}
