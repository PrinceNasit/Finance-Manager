import { Bell, ChevronDown, ChevronUp, Globe, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getBalance,
  getBudgetChartData,
  getDashboardFilters,
  getExpenseByCategory,
  getExpenseChange,
  getHealthScore,
  getIncomeByCategory,
  getIncomeChange,
  getIncomeExpenseData,
  getNews,
  getNotificationsFromStore,
  getRecentTransactions,
  getRecommendations,
  getSidebarOpen,
  getTotalExpense,
  getTotalIncome,
  getUnreadNotificationsCounts,
  getUser,
} from "../Selectors/Selector";
import { AppDispatch } from "../Store/store";
import "react-datepicker/dist/react-datepicker.css";
import getAccounts from "../Store/Account/Actions/getAccounts";
import BalanceCard from "../Components/Dashboard/BalanceCard";
import News from "../Components/Dashboard/News";
import CategoryCard from "../Components/Dashboard/CategoryCard";
import TransactionsCard from "../Components/Dashboard/TransactionsCard";
import RecentTransactions from "../Components/Dashboard/RecentTransactions";
import Select from "react-select";
import ReactCountryFlag from "react-country-flag";
import { Data } from "../Data/CountryNameCurrencyCodeData";
import { setFilters } from "../Store/Dashboard/dashboardSlice";
import getDashboardData from "../Store/Dashboard/Actions/GetDashboardData";
import Swal from "sweetalert2";
import getFinanceNews from "../Store/Dashboard/Actions/GetFinanceNews";
import getFinancialHealthScore from "../Store/Dashboard/Actions/GetFinancialHealthScore";
import BudgetCard from "../Components/Dashboard/BudgetChartCard";
import HealthScoreCard from "../Components/Dashboard/HealthScoreCard";
import NotificationSidebar from "../Components/Dashboard/NotificationSidebar";
import getNotifications from "../Store/Notification/Actions/GetNotifications";
import { useTranslation } from "react-i18next";

interface Account {
  id: number;
  accountType: string;
  balance: number;
  currency: string;
}
export default function Dashboard() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);
  const balance = useSelector(getBalance);
  const filters = useSelector(getDashboardFilters);
  const totalIncome = useSelector(getTotalIncome);
  const totalExpense = useSelector(getTotalExpense);
  const incomeDataByCategory = useSelector(getIncomeByCategory);
  const expenseDataByCategory = useSelector(getExpenseByCategory);
  const incomeExpenseData = useSelector(getIncomeExpenseData);
  const recentTransactions = useSelector(getRecentTransactions);
  const healthScore = useSelector(getHealthScore);
  const recommendations = useSelector(getRecommendations);
  const budgetChartData = useSelector(getBudgetChartData);
  const incomeChange = useSelector(getIncomeChange);
  const expenseChange = useSelector(getExpenseChange);
  const news = useSelector(getNews);
  const notifications = useSelector(getNotificationsFromStore);
  const unreadCounts = useSelector(getUnreadNotificationsCounts);
  const isSidebarOpen = useSelector(getSidebarOpen);
  const [isNotificationSidebarOpen, setIsNotificationSidebarOpen] =
    useState(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const countryData = Data;
  const openNotificationSidebar = () => setIsNotificationSidebarOpen(true);
  const closeNotificationSidebar = () => setIsNotificationSidebarOpen(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsOpen(false);
  };
  const currencyOptions = countryData.map((country) => ({
    value: country.country,
    label: (
      <div className="flex items-center">
        <ReactCountryFlag
          countryCode={country.currency.substring(0, 2)}
          className="w-5 h-5 mr-2"
        />
        {country.country}
      </div>
    ),
    code: country.currency,
  }));
  useEffect(() => {
    if (user?.id) {
      dispatch(getAccounts(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
            setAccounts(data.accounts);
          }
        });

      dispatch(getDashboardData(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
          } else {
            Swal.fire({
              icon: "error",
              text: data.message,
            });
          }
        });
      dispatch(getFinanceNews());
      dispatch(getFinancialHealthScore(user?.id));
      dispatch(getNotifications(user?.id));
    }
  }, [user?.id]);

  useEffect(() => {
    if (user?.id) {
      dispatch(getDashboardData(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
            // console.log(data);
          } else {
            Swal.fire({
              icon: "error",
              text: data.message,
            });
          }
        });
    }
  }, [filters]);
  return (
    <div
      className={`h-screen overflow-y-auto transition delay-1000 ${
        isSidebarOpen ? "w-[81%]" : "w-[93%]"
      }`}
    >
      <NotificationSidebar
        isSidebarOpen={isNotificationSidebarOpen}
        closeSidebar={closeNotificationSidebar}
        notifications={notifications}
      />
      <div className="w-[94.52%] mx-auto h-[6%] flex">
        <div className="w-[67%] h-full">
          <p className="h-[47%]  w-full mt-[2%] mb-[0.9%] text-gray-900 text-lg font-bold">
            {t("DASHBOARD.TITLE")}
          </p>
          <p className="h-[53%] w-full text-gray-500 text-sm ">
            {t("DASHBOARD.WELCOME", { name: user?.name })}
          </p>
        </div>
        <div className="w-[50%] h-[72%]  mr-[4%] my-[2%] flex items-center justify-center text-center gap-[2%]">
          <div className="relative inline-block text-left">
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
          <div className="w-[10%] h-full">
            <Search />
          </div>
          <div className="relative w-[7%] h-full cursor-pointer">
            <Bell onClick={openNotificationSidebar} />
            {unreadCounts > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCounts}
              </span>
            )}
          </div>
          <div className="w-[74%]">
            <Select
              options={currencyOptions}
              className="w-full mt-[1%] ml-[1%]"
              classNamePrefix="react-select"
              required
              placeholder={t("DASHBOARD.SELECT_CURRENCY")}
              getOptionValue={(e: any) => e.value}
              defaultValue={currencyOptions.find(
                (option) => option.value === "United States of America"
              )}
              onChange={(e: any) => {
                dispatch(setFilters({ currency: e.code }));
              }}
            />
          </div>
        </div>
      </div>
      <div className="w-[94.52%] z-0 h-[4%]  mx-auto mt-[2%] rounded-lg">
        <div className="w-[100%] px-auto h-full mx-auto mt-[1%] flex justify-between">
          <div className="w-[35%] h-full bg-gray-100 flex rounded-sm cursor-pointer">
            <div
              className={`w-[25%] h-[85%] ml-[1%] flex items-center m-auto justify-center ${
                filters.interval === "year" ? "bg-white" : "text-gray-400"
              }`}
              onClick={() => dispatch(setFilters({ interval: "year" }))}
            >
              {t("DASHBOARD.INTERVAL.YEAR")}
            </div>
            <div
              className={`w-[25%] h-[85%] flex items-center m-auto justify-center ${
                filters.interval === "month" ? "bg-white" : "text-gray-400"
              }`}
              onClick={() => dispatch(setFilters({ interval: "month" }))}
            >
              {t("DASHBOARD.INTERVAL.MONTH")}
            </div>
            <div
              className={`w-[25%] h-[85%] flex items-center m-auto justify-center ${
                filters.interval === "week" ? "bg-white" : "text-gray-400"
              }`}
              onClick={() => dispatch(setFilters({ interval: "week" }))}
            >
              {t("DASHBOARD.INTERVAL.WEEK")}
            </div>
            <div
              className={`w-[25%] mr-[0.8%] h-[85%] flex items-center m-auto justify-center ${
                filters.interval === "day" ? "bg-white" : "text-gray-400"
              }`}
              onClick={() => dispatch(setFilters({ interval: "day" }))}
            >
              {t("DASHBOARD.INTERVAL.DAY")}
            </div>
          </div>
          <div className="h-full z-0 w-[29%] mr-[4%] flex items-center justify-center text-center gap-[2%]">
            <div className="border flex items-center justify-center gap-2 h-full mr-[2%] border-gray-200 rounded-md p-[1%] w-[45%] text-gray-400 text-sm">
              <p className="text-gray-900 font-medium inline-flex ">
                {filters.account == 0
                  ? t("DASHBOARD.ALL_ACCOUNTS")
                  : accounts.find((account) => account.id === filters.account)
                      ?.accountType}
              </p>
              <div className="relative">
                <div
                  onClick={() =>
                    setIsAccountDropdownOpen(!isAccountDropdownOpen)
                  }
                  className="cursor-pointer w-5 h-5 border border-gray-100 rounded-full p-1 bg-white flex items-center justify-center"
                >
                  {isAccountDropdownOpen ? (
                    <ChevronUp size={18} strokeWidth={2} color="black" />
                  ) : (
                    <ChevronDown size={18} strokeWidth={2} color="black" />
                  )}
                </div>

                {isAccountDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-1 min-w-[150px] max-h-40 overflow-y-auto 
      border border-gray-100 bg-white shadow-md rounded-md z-50"
                  >
                    <div
                      className="px-0 py-2 hover:bg-gray-100 cursor-pointer bg-white text-sm"
                      onClick={() => {
                        dispatch(setFilters({ account: 0 }));
                        setIsAccountDropdownOpen(false);
                      }}
                    >
                      {t("DASHBOARD.ALL_ACCOUNTS")}
                    </div>
                    {accounts.map((account) => (
                      <div
                        key={account.id}
                        className="px-0 py-2 hover:bg-gray-100 cursor-pointer bg-white text-sm"
                        onClick={() => {
                          dispatch(setFilters({ account: Number(account.id) }));
                          setIsAccountDropdownOpen(false);
                        }}
                      >
                        {account.accountType}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[94%] z-0 h-[78%] mx-auto mt-[1%]">
        <div className="flex h-[48%] gap-[2%] w-full">
          <BalanceCard
            balance={balance}
            totalIncome={totalIncome}
            currency={filters.currency}
            totalExpense={totalExpense}
            incomeChange={incomeChange}
            expenseChange={expenseChange}
            interval={filters.interval}
            t={t}
          />
          <BudgetCard budgetSpentData={budgetChartData} t={t} />
          <HealthScoreCard
            healthScore={healthScore}
            recommendations={recommendations}
            t={t}
          />
        </div>
        <div className="flex gap-[2%] h-[54%] w-full mt-[1.2%]">
          <TransactionsCard incomeExpenseData={incomeExpenseData} t={t} />
          <CategoryCard
            incomeDataByCategory={incomeDataByCategory}
            expenseDataByCategory={expenseDataByCategory}
            t={t}
          />
        </div>
        <div className="flex gap-[2%] h-[54%] w-full mt-[1.2%]">
          <News news={news} t={t} />
          <RecentTransactions recentTransactions={recentTransactions} t={t} />
        </div>
      </div>
    </div>
  );
}
