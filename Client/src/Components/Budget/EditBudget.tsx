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
import Swal from "sweetalert2";
import updateBudget from "../../Store/Budget/Actions/EditBudget";
import { categories } from "../../Data/Categories";
import { TFunction } from "i18next";

interface Account {
  id: number;
  accountType: string;
  balance: number;
  currency: string;
}

interface Budget {
  id: number;
  name: string;
  amount: number;
  accountId: number;
  category: string;
  currency: string;
}

export default function EditBudget({
  isEditSidebarOpen,
  closeEditSidebar,
  budget,
  t,
}: {
  isEditSidebarOpen: boolean;
  closeEditSidebar: () => void;
  budget: Budget | null;
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);
  const [currency, setCurrency] = useState<string>(budget?.currency || "");
  const [accounts, setAccounts] = useState<Account[]>([]);
  const isLoading = useSelector(getLoading);
  const Categories = categories;
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: budget?.name || "",
      amount: budget?.amount || "",
      accountId: budget?.accountId.toString() || "",
      category: budget?.category || "food",
    },
  });

  useEffect(() => {
    if (budget) {
      setValue("name", budget.name);
      setValue("amount", budget.amount);
      setValue("accountId", budget.accountId.toString());
      setValue("category", budget.category);
      setCurrency(budget.currency);
    }
  }, [budget, setValue]);

  const onSubmit = (data: any) => {
    data.userId = user?.id;
    data.accountId = Number(data.accountId);
    data.amount = Number(data.amount);
    data.currency = currency;
    console.log(data);
    dispatch(updateBudget(data))
      .unwrap()
      .then((res) => {
        if (res.success) {
          Swal.fire({
            icon: "success",
            title: "Budget Updated",
            text: t("EDIT_BUDGET.SUCCESS_MESSAGE"),
          });
          closeEditSidebar();
        } else {
          toast.error(res.message, {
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
    if (isEditSidebarOpen) {
      dispatch(getAccounts(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
            setAccounts(data.accounts);
          }
        });
    }
  }, [isEditSidebarOpen]);

  return (
    <div>
      <div
        className={`fixed inset-0 z-50 ${
          isEditSidebarOpen ? "block" : "hidden"
        } transition delay-100`}
      >
        <div
          className="fixed inset-0 bg-black opacity-50"
          onClick={closeEditSidebar}
        ></div>

        <div className="fixed right-0 top-0 h-full w-[32%] border border-gray-100 bg-white shadow-xl">
          <ToastContainer />

          <div className="flex justify-between h-full flex-col">
            <div className="h-[73%]">
              <div className="w-full h-[8%] flex justify-between items-center  p-[2%]">
                <p className="w-[61%] h-[35%] font-medium text-lg">
                  {t("EDIT_BUDGET.TITLE")}
                </p>
                <button
                  onClick={closeEditSidebar}
                  className="p-2 border rounded-full cursor-pointer bg-gray-100"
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
                    {" "}
                    {t("EDIT_BUDGET.NAME")}
                  </label>
                  <input
                    type="text"
                    {...register("name", {
                      required: t("EDIT_BUDGET.NAME_REQUIRED"),
                    })}
                    className="w-full p-1 border border-gray-400 rounded"
                    placeholder="Ex: Household"
                  />
                  {errors.name && (
                    <p className="text-red-500">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block font-medium">
                    {" "}
                    {t("EDIT_BUDGET.AMOUNT")}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register("amount", {
                      required: t("EDIT_BUDGET.AMOUNT_REQUIRED"),
                      min: 0.01,
                    })}
                    className="w-full p-1 border border-gray-400 rounded"
                    placeholder="Ex: 9000"
                  />
                  {errors.amount && (
                    <p className="text-red-500">{errors.amount.message}</p>
                  )}
                </div>
                <div className="w-full">
                  <label htmlFor="currency" className="w-[92%] font-medium">
                    {t("EDIT_BUDGET.CURRENCY")}
                  </label>
                  <Select
                    options={currencyOptions}
                    className="w-full border-black mt-[1%] "
                    classNamePrefix="react-select"
                    required
                    getOptionValue={(e: any) => e.value}
                    value={currencyOptions.find(
                      (option) => option.code === currency
                    )}
                    onChange={(e: any) => setCurrency(e.code)}
                  />
                </div>

                <div>
                  <label className="block font-medium">
                    {" "}
                    {t("EDIT_BUDGET.ACCOUNT")}
                  </label>
                  <select
                    {...register("accountId", {
                      required: t("EDIT_BUDGET.ACCOUNT_REQUIRED"),
                    })}
                    className="w-full p-1 border border-gray-400 rounded"
                  >
                    <option value=""> {t("EDIT_BUDGET.SELECT_ACCOUNT")}</option>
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
                  <label className="block font-medium">
                    {" "}
                    {t("EDIT_BUDGET.CATEGORY")}
                  </label>
                  <select
                    {...register("category", {
                      required: t("EDIT_BUDGET.CATEGORY_REQUIRED"),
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
                  {t("EDIT_BUDGET.UPDATE")}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
