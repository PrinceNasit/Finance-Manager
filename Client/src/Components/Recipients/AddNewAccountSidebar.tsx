import { X, Plus } from "lucide-react";
import { useState } from "react";
import ReactCountryFlag from "react-country-flag";
import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { getLoading, getUser } from "../../Selectors/Selector";
import { AppDispatch } from "../../Store/store";
import addAccount from "../../Store/Account/Actions/AddAccount";
import Swal from "sweetalert2";
import { Data } from "../../Data/CountryNameCurrencyCodeData";
import { TFunction } from "i18next";

const predefinedAccountTypes = [
  { value: "bank", label: "Bank" },
  { value: "credit_card", label: "Credit Card" },
  { value: "investment", label: "Investment" },
  { value: "crypto", label: "Crypto" },
];

type FormData = {
  balance: string;
  currency: { value: string; code: string } | null;
  accountType: { value: string; label: string } | null;
};

export default function AddNewAccountSidebar({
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
  const [accountTypes, setAccountTypes] = useState(predefinedAccountTypes);
  const [newAccountType, setNewAccountType] = useState("");

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      balance: "",
      currency: null,
      accountType: null,
    },
  });

  const onSubmit = (data: FormData) => {
    if (!data.currency || !data.accountType) {
      Swal.fire({
        icon: "error",
        title: "",
        text: t("ADD_ACCOUNT.ERROR_SELECT_ALL_FIELDS"),
      });
      return;
    }

    const payload = {
      userId: Number(user?.id),
      balance: data.balance,
      currency: data.currency.code,
      accountType: data.accountType.value,
    };

    dispatch(addAccount(payload))
      .unwrap()
      .then((response) => {
        Swal.fire({
          icon: response?.success ? "success" : "error",
          title: "",
          text: response.message,
        });
      });

    closeSidebar();
  };

  const handleAddNewAccountType = () => {
    if (newAccountType.trim() === "") return;
    const newType = { value: newAccountType.toLowerCase(), label: newAccountType };
    setAccountTypes((prev) => [...prev, newType]);
    setValue("accountType", newType);
    setNewAccountType("");
  };

  const currencyOptions = Data.map((country) => ({
    value: country.country,
    label: (
      <div className="flex items-center">
        <ReactCountryFlag countryCode={country.currency.substring(0, 2)} className="w-5 h-5 mr-2" />
        {country.country}
      </div>
    ),
    code: country.currency,
  }));

  return (
    <div>
      <div className={`fixed inset-0 z-50 ${isSidebarOpen ? "block" : "hidden"} transition delay-100`}>
        <div className="fixed inset-0 bg-black opacity-50" onClick={closeSidebar}></div>

        <div className="fixed right-0 top-0 h-full w-[28%] border border-gray-100 bg-white shadow-xl">
          <div className="flex flex-col justify-between h-full p-4">
            {/* Header */}
            <div className="flex justify-between items-center">
              <p className="text-lg font-semibold">{t("ADD_ACCOUNT.TITLE")}</p>
              <button onClick={closeSidebar} className="p-2 border rounded-full cursor-pointer bg-gray-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
              {/* Currency Selection */}
              <div className="mt-4">
                <label className="text-gray-900 font-medium">{t("ADD_ACCOUNT.CURRENCY")}</label>
                <Controller
                  control={control}
                  name="currency"
                  rules={{ required: true }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={currencyOptions}
                      className="mt-1"
                      classNamePrefix="react-select"
                      getOptionValue={(e: any) => e.value}
                      onChange={(selected) => field.onChange(selected)}
                    />
                  )}
                />
                {errors.currency && <p className="text-red-500 text-sm mt-1">{t("ADD_ACCOUNT.REQUIRED_FIELD")}</p>}
              </div>

              {/* Account Balance */}
              <div className="mt-4">
                <label className="text-gray-900 font-medium">{t("ADD_ACCOUNT.ACCOUNT_BALANCE")}</label>
                <Controller
                  control={control}
                  name="balance"
                  rules={{ required: true, min: 1 }}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="number"
                      placeholder="Ex: 9000"
                      className="w-full border border-gray-200 rounded-md p-2 outline-none bg-transparent"
                    />
                  )}
                />
                {errors.balance && <p className="text-red-500 text-sm mt-1">{t("ADD_ACCOUNT.REQUIRED_FIELD")}</p>}
              </div>

              {/* Account Type Selection */}
              <div className="mt-4">
                <label className="text-gray-900 font-medium">{t("ADD_ACCOUNT.ACCOUNT_TYPE")}</label>
                <Controller
                  control={control}
                  name="accountType"
                  rules={{ required: true }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={accountTypes}
                      className="mt-1"
                      classNamePrefix="react-select"
                      getOptionValue={(e: any) => e.value}
                      onChange={(selected) => field.onChange(selected)}
                      value={watch("accountType")}
                    />
                  )}
                />
                {errors.accountType && <p className="text-red-500 text-sm mt-1">{t("ADD_ACCOUNT.REQUIRED_FIELD")}</p>}
              </div>

              {/* Add Custom Account Type */}
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="text"
                  value={newAccountType}
                  onChange={(e) => setNewAccountType(e.target.value)}
                  placeholder={t("ADD_ACCOUNT.ADD_CUSTOM_ACCOUNT_TYPE")}
                  className="w-full border border-gray-300 p-2 rounded-md outline-none"
                />
                <button onClick={handleAddNewAccountType} type="button" className="p-2 bg-black text-white rounded-md">
                  <Plus size={18} />
                </button>
              </div>

              {/* Submit Button */}
              <div className="mt-auto">
                <button
                  type="submit"
                  className="w-full bg-black text-white font-medium p-3 rounded-md mt-4"
                  disabled={Boolean(isLoading)}
                >
                  {t("ADD_ACCOUNT.CONFIRM")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
