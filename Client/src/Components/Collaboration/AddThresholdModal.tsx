import React from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { X } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import { Data } from "../../Data/CountryNameCurrencyCodeData";
import { categories } from "../../Data/Categories";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../Store/store";
import addUserThreshold from "../../Store/Collaboration/Actions/AddUserThreshold";
import Swal from "sweetalert2";
import { TFunction } from "i18next";

export default function AddThresholdModal({
  member,
  familyId,
  onClose,
  t,
}: {
  member: { id: number; name: string; email: string };
  familyId: number;
  onClose: () => void;
  t: TFunction<"translation", undefined>;
}) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch<AppDispatch>();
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

  const onSubmit = (data: any) => {
    data.userId = Number(member.id);
    data.familyId = Number(familyId);
    data.currency = data.currency.code;
    data.category = data.category.value;
    data.amount = Number(data.amount);
    dispatch(addUserThreshold(data))
      .unwrap()
      .then((data) => {
        if (data.success) {
          Swal.fire({
            icon: "success",
            text: data.message,
          });
        } else {
          Swal.fire({
            icon: "error",
            text: data.message,
          });
        }
      });
    console.log("Threshold Data:", data);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-md">
      <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">
            {t("ADD_THRESHOLD.ADD")} {t("ADD_THRESHOLD.THRESHOLDS_FOR",{name:member.name})}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Controller
            name="category"
            control={control}
            rules={{ required: t("ADD_THRESHOLD.CATEGORY_REQUIRED") }}
            render={({ field }) => (
              <Select
                {...field}
                options={Categories}
                placeholder={t("ADD_THRESHOLD.ADD_CATEGORY")}
              />
            )}
          />
          {errors.category && (
            <p className="text-red-500 text-sm">
              {String(errors.category.message)}
            </p>
          )}

          <Controller
            name="currency"
            control={control}
            rules={{ required: t("ADD_THRESHOLD.CURRENCY_REQUIRED") }}
            render={({ field }) => (
              <Select
                {...field}
                options={currencyOptions}
                placeholder={t("ADD_THRESHOLD.ADD_CURRENCY")}
              />
            )}
          />
          {errors.currency && (
            <p className="text-red-500 text-sm">
              {String(errors.currency.message)}
            </p>
          )}

          <Controller
            name="amount"
            control={control}
            rules={{
              required: t("ADD_THRESHOLD.AMOUNT_REQUIRED"),
              min: { value: 1, message: "Amount must be greater than 0" },
            }}
            render={({ field }) => (
              <input
                {...field}
                type="number"
                placeholder={t("ADD_THRESHOLD.ADD_AMOUNT")}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            )}
          />
          {errors.amount && (
            <p className="text-red-500 text-sm">
              {String(errors.amount.message)}
            </p>
          )}

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded-md text-gray-700 hover:bg-gray-300 transition"
            >
              {t("ADD_THRESHOLD.CANCEL")}
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
            >
              {t("ADD_THRESHOLD.ADD")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
