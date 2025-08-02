import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { getLoading, getUser } from "../../Selectors/Selector";
import { AppDispatch } from "../../Store/store";
import getAllUsers from "../../Store/Auth/Actions/GetAllUsers";
import getAccounts from "../../Store/Account/Actions/getAccounts";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import addTransaction from "../../Store/Transaction/Actions/AddTransaction";
import Swal from "sweetalert2";
import { Data } from "../../Data/CountryNameCurrencyCodeData";
import ReactCountryFlag from "react-country-flag";
import { categories } from "../../Data/Categories";
import { TFunction } from "i18next";
interface User {
  id: number;
  name: string;
}

interface Account {
  id: number;
  accountType: string;
  balance: number;
  currency: string;
}

export default function AddNewTransactionSidebar({
  isSidebarOpen,
  closeSidebar,
  t,
}: {
  isSidebarOpen: boolean;
  closeSidebar: () => void;
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const isLoading = useSelector(getLoading);
  const user = useSelector(getUser);
  const [currency, setCurrency] = React.useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const countryData = Data;
  const Categories = categories;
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
    if (isSidebarOpen) {
      dispatch(getAllUsers())
        .unwrap()
        .then((data) => {
          if (data.success) {
            setUsers(data.users?.filter((u: User) => u.id !== user?.id));
          }
        });

      dispatch(getAccounts(Number(user?.id)))
        .unwrap()
        .then((data) => {
          if (data.success) {
            setAccounts(data.accounts);
          }
        });
    }
  }, [isSidebarOpen]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      to: "",
      amount: "",
      type: "Income",
      description: "",
      accountId: "",
      category: "Food",
      date: "",
    },
  });

  const onSubmit = (data: any) => {
    data.from = user?.id;
    data.to = Number(data.to);
    data.amount = Number(data.amount);
    data.accountId = Number(data.accountId);
    data.date = new Date(data.date);
    data.currency = currency;
    dispatch(addTransaction(data))
      .unwrap()
      .then((data) => {
        if (data?.success) {
          console.log(data);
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

  return (
    <div>
      <div
        className={`fixed inset-0 z-50 ${
          isSidebarOpen ? "block" : "hidden"
        } transition delay-100`}
      >
        <div
          className="fixed inset-0 bg-black opacity-50"
          onClick={closeSidebar}
        ></div>

        <div className="fixed right-0 top-0 h-full w-[32%] border border-gray-100 bg-white shadow-xl">
          <ToastContainer />

          <div className="flex justify-between h-full flex-col">
            <div className="h-[73%]">
              <div className="w-full h-[8%] flex justify-between items-center p-[2%]">
                <p className="w-[61%] h-[35%] font-medium text-lg">
                  {t("ADD_TRANSACTION.ADD_NEW_TRANSACTION")}
                </p>
                <button
                onClick={closeSidebar}
                className="p-2 border rounded-full mt-[6%] cursor-pointer bg-gray-100"
              >
                <X size={20} />
              </button>
              </div>

              <div className="max-w-lg mx-auto bg-white text-gray-800 p-4 rounded-lg">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
                  <div>
                    <label className="block font-medium">To </label>
                    <select
                      {...register("to", { required: "Receiver is required" })}
                      className="w-full p-2 border border-gray-400 rounded"
                    >
                      <option value="">
                        {" "}
                        {t("ADD_TRANSACTION.SELECT_USER")}
                      </option>
                      {users.map((user) => (
                        <option key={user.id} value={Number(user.id)}>
                          {user.name}
                        </option>
                      ))}
                    </select>
                    {errors.to && (
                      <p className="text-red-500">{errors.to.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium">
                      {" "}
                      {t("ADD_TRANSACTION.AMOUNT")}
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("amount", {
                        required: "Amount is required",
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
                    <label
                      htmlFor="currency"
                      className="w-[92%]  text-gray-900 font-medium"
                    >
                      {t("ADD_TRANSACTION.CURRENCY")}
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
                    <label className="block font-medium">
                      {t("ADD_TRANSACTION.TRANSACTION_TYPE")}
                    </label>
                    <select
                      {...register("type", { required: "Type is required" })}
                      className="w-full p-2 border border-gray-400 rounded"
                    >
                      <option value="Income">
                        {" "}
                        {t("ADD_TRANSACTION.INCOME")}
                      </option>
                      <option value="Expense">
                        {" "}
                        {t("ADD_TRANSACTION.EXPENSE")}
                      </option>
                    </select>
                    {errors.type && (
                      <p className="text-red-500">{errors.type.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium">
                      {" "}
                      {t("ADD_TRANSACTION.DESCRIPTION")}
                    </label>
                    <textarea
                      {...register("description")}
                      className="w-full p-1 border border-gray-400 rounded"
                      placeholder="Ex: Payment for rent"
                    />
                    {errors.description && (
                      <p className="text-red-500">
                        {errors.description.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium">
                      {" "}
                      {t("ADD_TRANSACTION.ACCOUNT")}
                    </label>
                    <select
                      {...register("accountId", {
                        required: "Account is required",
                      })}
                      className="w-full p-1 border border-gray-400 rounded"
                    >
                      <option value="">
                        {" "}
                        {t("ADD_TRANSACTION.SELECT_ACCOUNT")}
                      </option>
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
                      {t("ADD_TRANSACTION.CATEGORY")}
                    </label>
                    <select
                      {...register("category", {
                        required: "Category is required",
                      })}
                      className="w-full p-1 border border-gray-400 rounded"
                    >
                      {Categories.map((category) => {
                        return (
                          <option value={category.value} key={category.value}>
                            {category.label}
                          </option>
                        );
                      })}
                    </select>
                    {errors.category && (
                      <p className="text-red-500">{errors.category.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block font-medium">
                      {" "}
                      {t("ADD_TRANSACTION.DATE")}
                    </label>
                    <input
                      type="datetime-local"
                      {...register("date", {
                        required: "Date is required",
                      })}
                      className="w-full p-1 border border-gray-400 rounded"
                      placeholder="Ex: Payment for rent"
                    />
                    {errors.date && (
                      <p className="text-red-500">{errors.date.message}</p>
                    )}
                  </div>
                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-[4%] text-white cursor-pointer font-medium p-2 rounded bg-black"
                    disabled={Boolean(isLoading)}
                  >
                    {t("ADD_TRANSACTION.CONFIRM")}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
