import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import Select from "react-select";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Data } from "../../Data/CountryNameCurrencyCodeData";
import ReactCountryFlag from "react-country-flag";
import React, { useEffect, useState } from "react";
import { getLoading, getUser } from "../../Selectors/Selector";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../Store/store";
import getAccounts from "../../Store/Account/Actions/getAccounts";
import addBudget from "../../Store/Budget/Actions/AddBudget";
import Swal from "sweetalert2";
import { categories } from "../../Data/Categories";
import { TFunction } from "i18next";
interface Account {
  id: number;
  accountType: string;
  balance: number;
  currency: string;
}
export default function AddBudget({
  isAddSidebarOpen,
  closeSidebar,
  t,
}: {
  isAddSidebarOpen: boolean;
  closeSidebar: () => void;
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);
  const [currency, setCurrency] = React.useState<string>("");
  const [accounts, setAccounts] = useState<Account[]>([]);
  const isLoading = useSelector(getLoading);
  const Categories = categories;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      amount: "",
      accountId: "",
      category: "Food",
    },
  });
  const onSubmit = (data: any) => {
    data.userId = user?.id;
    data.accountId = Number(data.accountId);
    data.amount = Number(data.amount);
    data.currency = currency;
    dispatch(addBudget(data))
      .unwrap()
      .then((data) => {
        if (data.success) {
          Swal.fire({
            icon: "success",
            title: "",
            text: data.message,
          });
          closeSidebar();
        } else {
          toast.error(data.message, {
            autoClose: 3000,
            closeOnClick: true,
          });
        }
      });
  };
  const countryData = Data;
  const currencyOptions = countryData.map((country) => ({
    value: country.currencyName,
    label: (
      <div className="flex items-center">
        <ReactCountryFlag
          countryCode={country.currency.substring(0, 2)}
          className="w-5 h-5 mr-2"
        />
        {country.currencyName}
      </div>
    ),
    code: country.currency,
  }));
  useEffect(() => {
    if (isAddSidebarOpen) {
      dispatch(getAccounts(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
            setAccounts(data.accounts);
          }
        });
    }
  }, [isAddSidebarOpen]);
  return (
    <div>
      <div
        className={`fixed inset-0 z-50 ${
          isAddSidebarOpen ? "block" : "hidden"
        } transition delay-100`}
      >
        <div
          className="fixed inset-0 bg-black opacity-50"
          onClick={closeSidebar}
        ></div>

        <div className="fixed right-0 top-0 h-full w-[27%] border border-gray-100 bg-white shadow-xl">
          <ToastContainer />

          <div className="flex justify-between h-full flex-col">
            <div className="h-[73%]">
              <div className="w-full h-[8%] flex justify-between items-center  p-[2%]">
                <p className="w-[61%] h-[35%] font-medium text-lg">
                  {t("ADD_BUDGET.TITLE")}
                </p>
                <button
                onClick={closeSidebar}
                className="p-2 border mt-[6%] rounded-full cursor-pointer bg-gray-100"
              >
                <X size={20} />
              </button>
              </div>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-3 p-[2%] mt-[4%]"
              >
                <div>
                  <label className="block font-medium">
                    {t("ADD_BUDGET.NAME")}
                  </label>
                  <input
                    type="text"
                    {...register("name", {
                      required: t("ADD_BUDGET.ERROR_NAME_REQUIRED"),
                    })}
                    placeholder={t("ADD_BUDGET.PLACEHOLDER_NAME")}
                    className="w-full p-1 border border-gray-400 rounded"
                  />
                  {errors.name && (
                    <p className="text-red-500">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block font-medium">{t("ADD_BUDGET.AMOUNT")}</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register("amount", {
                      required: "Amount is required",
                      min: 0.01,
                    })}
                    className="w-full p-1 border border-gray-400 rounded"
                    placeholder={t("ADD_BUDGET.PLACEHOLDER_AMOUNT")}
                  />
                  {errors.amount && (
                    <p className="text-red-500">{errors.amount.message}</p>
                  )}
                </div>
                <div className="w-full">
                  <label htmlFor="currency" className="w-[92%] font-medium">
                  {t("ADD_BUDGET.CURRENCY")}
                  </label>
                  <Select
                    options={currencyOptions}
                    className="w-full border-black mt-[1%] "
                    classNamePrefix="react-select"
                    required
                    getOptionValue={(e: any) => e.value}
                    onChange={(e: any) => {
                      setCurrency(e.code);
                    }}
                  />
                </div>

                <div>
                  <label className="block font-medium">{t("ADD_BUDGET.ACCOUNT")}</label>
                  <select
                    {...register("accountId", {
                      required: "Account is required",
                    })}
                    className="w-full p-1 border border-gray-400 rounded"
                  >
                    <option value="">{t("ADD_BUDGET.SELECT_ACCOUNT")}</option>
                    {accounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.accountType} - {account.balance}{" "}
                        {account.currency}
                      </option>
                    ))}
                  </select>
                  {errors.accountId && (
                    <p className="text-red-500">{errors.accountId.message}</p>
                  )}
                </div>

                <div>
                  <label className="block font-medium">{t("ADD_BUDGET.CATEGORY")}</label>
                  <select
                    {...register("category", {
                      required: "Category is required",
                    })}
                    className="w-full p-1 border border-gray-400 rounded"
                  >
                    {Categories.map((category) => {
                      return (
                        <option value={category.value}>{category.label}</option>
                      );
                    })}
                  </select>
                  {errors.category && (
                    <p className="text-red-500">{errors.category.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full mt-[44%] text-white cursor-pointer font-medium p-2 rounded bg-black"
                  disabled={Boolean(isLoading)}
                >
                 {t("ADD_BUDGET.CONFIRM")}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
