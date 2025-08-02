import getSymbolFromCurrency from "currency-symbol-map";
import React from "react";
import ReactCountryFlag from "react-country-flag";
import { useDispatch, useSelector } from "react-redux";
import { getSelectedBudgetId } from "../../Selectors/Selector";
import { AppDispatch } from "../../Store/store";
import { setBudgetId } from "../../Store/Budget/budgetSlice";
import { TFunction } from "i18next";

interface BudgetCardProps {
  name: string;
  amount: number;
  spent: number;
  currency: string;
  category: string;
  account: string;
  id: number;
  t: TFunction<"translation", undefined>;
}

const BudgetCard: React.FC<BudgetCardProps> = ({
  name,
  amount,
  spent,
  currency,
  category,
  account,
  id,
  t,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const remaining = amount - spent;
  const percentageUsed = (spent / amount) * 100;
  const budgetId = useSelector(getSelectedBudgetId);
  return (
    <div
      onClick={() =>
        budgetId === 0 || id != budgetId
          ? dispatch(setBudgetId(id))
          : dispatch(setBudgetId(0))
      }
      className={`bg-white shadow-md h-[37%] rounded-lg p-6 w-80  hover:shadow-lg transition ${
        budgetId === id ? "border" : ""
      }`}
    >
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
          <p className="text-sm text-gray-600">{category}</p>
        </div>
        <div>
          <ReactCountryFlag countryCode={currency?.substring(0, 2)} />
          {currency}
        </div>
      </div>

      <div className="mt-2">
        <p className="text-sm text-gray-500">
          {t("BUDGET_CARD.ACCOUNT")}:{" "}
          <span className="font-medium">{account} </span>
        </p>
        <p className="text-sm text-gray-500">
          {t("BUDGET_CARD.SPENT")}:{" "}
          <span className="font-medium">
            {getSymbolFromCurrency(currency)} {spent?.toFixed(2)}
          </span>
        </p>
        <p className="text-sm text-gray-500">
          {t("BUDGET_CARD.REMAINING")}:{" "}
          <span className="font-medium">
            {getSymbolFromCurrency(currency)} {remaining?.toFixed(2)}
          </span>
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
        <div
          className={`h-2.5 rounded-full ${
            percentageUsed >= 80
              ? "bg-red-500"
              : percentageUsed >= 50
              ? "bg-yellow-500"
              : "bg-green-500"
          }`}
          style={{ width: `${Math.min(percentageUsed, 100)}%` }}
        ></div>
      </div>

      <p className="text-xs text-gray-500 mt-1">
        {t("BUDGET_CARD.BUDGET_USED", {
          percentage: percentageUsed.toFixed(1),
        })}
      </p>
    </div>
  );
};

export default BudgetCard;
