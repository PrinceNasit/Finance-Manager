import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getBudgetFilters,
  getBudgetsFromStore,
  getSelectedBudgetId,
  getSidebarOpen,
  getUser,
} from "../Selectors/Selector";
import Select from "react-select";
import {
  ChevronDown,
  ChevronUp,
  Edit,
  Globe,
  Search,
  Trash2,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppDispatch } from "../Store/store";
import getAccounts from "../Store/Account/Actions/getAccounts";
import AddBudget from "../Components/Budget/AddBudget";
import ReactCountryFlag from "react-country-flag";
import { Data } from "../Data/CountryNameCurrencyCodeData";
import BudgetCard from "../Components/Budget/BudgetCard";
import getBudgets from "../Store/Budget/Actions/GetBudgets";
import { setFilters } from "../Store/Budget/budgetSlice";
import DeleteBudget from "../Components/Budget/DeleteBudget";
import EditBudget from "../Components/Budget/EditBudget";
import { useTranslation } from "react-i18next";
interface Account {
  id: number;
  accountType: string;
  balance: number;
  currency: string;
}
export default function Budget() {
  const { t, i18n } = useTranslation();
  const user = useSelector(getUser);
  const dispatch = useDispatch<AppDispatch>();
  const filters = useSelector(getBudgetFilters);
  const budgets = useSelector(getBudgetsFromStore);
  const budgetId = useSelector(getSelectedBudgetId);
  const isSidebarOpen = useSelector(getSidebarOpen);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddSidebarOpen, setIsAddSidebarOpen] = useState(false);
  const [isEditSidebarOpen, setIsEditSidebarOpen] = useState(false);
  const openSidebar = () => setIsAddSidebarOpen(true);
  const closeSidebar = () => setIsAddSidebarOpen(false);
  const openEditSidebar = () => setIsEditSidebarOpen(true);
  const closeEditSidebar = () => setIsEditSidebarOpen(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsOpen(false);
  };
  const countryData = Data;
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

      dispatch(getBudgets(Number(user?.id)))
        .unwrap()
        .then(() => {
        });
    }
  }, [user?.id]);
  useEffect(() => {
    if (user?.id) {
      console.log(filters);
      dispatch(getBudgets(Number(user?.id)))
        .unwrap()
        .then(() => {});
    }
  }, [filters]);

  const handleDelete = () => {
    if (budgetId === 0) {
      toast.warning(t("BUDGET.DELETE_BUDGET_WARNING"), {
        autoClose: 3000,
        closeOnClick: true,
      });
      return;
    }
    setIsDeleteModalOpen(true);
  };
  const handleEdit = () => {
    if (budgetId === 0) {
      toast.warning(t("BUDGET.EDIT_BUDGET_WARNING"), {
        autoClose: 3000,
        closeOnClick: true,
      });
      return;
    }
    openEditSidebar();
  };
  return (
    <div
      className={`h-screen transition delay-1000 ${
        isSidebarOpen ? "w-[81%]" : "w-[93%]"
      }`}
    >
      <AddBudget
        isAddSidebarOpen={isAddSidebarOpen}
        closeSidebar={closeSidebar}
        t={t}
      />
      <EditBudget
        isEditSidebarOpen={isEditSidebarOpen}
        closeEditSidebar={closeEditSidebar}
        budget={budgets?.find((budget) => budget.id === budgetId) || null}
        t={t}
      />
      <DeleteBudget
        isDeleteModelOpen={isDeleteModalOpen}
        setIsDeleteModelOpen={setIsDeleteModalOpen}
        budgetId={budgetId}
        t={t}
      />
      <div className="w-[94.52%] mx-auto h-[6%] flex">
        <ToastContainer />
        <div className="w-[67%] h-full">
          <p className="h-[47%] text-xl text-gray-900 w-full mt-[2%] mb-[1.5%]text-lg font-bold">
            {t("BUDGET.TITLE")}
          </p>
          <p className="h-[53%] w-full mt-[1%] text-gray-500 text-sm ">
            {t("BUDGET.DESCRIPTION")}
          </p>
        </div>
        <div className="w-[38%] h-[72%]  mr-[5.5%] my-[2%] flex items-center justify-center text-center gap-[2%]">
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
              value={t("BUDGET.ADD_BUDGET")}
              onClick={openSidebar}
            />
          </div>
        </div>
      </div>
      <hr className="mt-[3%] w-[96%] mx-auto text-gray-200" />
      <div className="w-[94.52%] z-0 h-[5%] mt-[1%] mx-auto rounded-lg">
        <div className="w-[100%] px-auto h-full mx-auto mt-[1%] flex justify-between">
          <div className="w-[35%] h-full flex rounded-sm cursor-pointer"></div>
          <div className="h-full z-0 w-[45%] mr-[5%] gap-[2%] flex items-center justify-center text-center ">
            <div className="w-[5%] mr-[1%]" onClick={handleDelete}>
              <Trash2 color={budgetId === 0 ? "gray" : "black"} />
            </div>
            <div className="w-[5%] mr-[1%]" onClick={handleEdit}>
              <Edit color={budgetId === 0 ? "gray" : "black"} />
            </div>
            <div className="border flex items-center justify-center gap-2 h-full border-gray-200 rounded-md p-[1%] w-[45%] text-gray-400 text-sm">
              <p className="text-gray-900 font-medium inline-flex ">
                {filters.account == 0
                  ? t("BUDGET.ALL_ACCOUNTS")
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
                    className="absolute top-full left-4 mt-1 min-w-[150px] max-h-40 overflow-y-auto 
    border border-gray-100 bg-white shadow-md rounded-md z-50"
                  >
                    <div
                      className="px-0 py-2 hover:bg-gray-100 cursor-pointer bg-white text-sm"
                      onClick={() => {
                        dispatch(setFilters({ account: 0 }));
                        setIsAccountDropdownOpen(false);
                      }}
                    >
                      {t("BUDGET.ALL_ACCOUNTS")}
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
            <div className="w-[70%] mr-[2.5%] h-full ">
              <Select
                options={currencyOptions}
                className="w-full "
                classNamePrefix="react-select"
                required
                placeholder={t("BUDGET.SELECT_CURRENCY")}
                getOptionValue={(e: any) => e.value}
                defaultValue={currencyOptions.find(
                  (option) => option.code === "DEFAULT"
                )}
                onChange={(e: any) => {
                  if (e.code === "DEFAULT")
                    dispatch(setFilters({ currency: "default" }));
                  else dispatch(setFilters({ currency: e.code }));
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-[80%] w-[94.52%] mt-[2%] mx-auto flex flex-wrap gap-x-8">
        {budgets?.map((budget) => (
          <BudgetCard
            key={budget.id}
            id={budget.id}
            name={budget.name}
            amount={budget.amount}
            account={budget.account?.accountType}
            currency={budget.currency}
            category={budget.category}
            spent={budget.spent}
            t={t}
          />
        ))}
      </div>
    </div>
  );
}
