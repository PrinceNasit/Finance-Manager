import { Banknote, TrendingUp, TrendingDown } from "lucide-react";
import getSymbolFromCurrency from "currency-symbol-map";
import { TFunction } from "i18next";

export default function BalanceCard({
  balance,
  totalIncome,
  totalExpense,
  currency,
  incomeChange,
  expenseChange,
  interval,
  t,
}: {
  balance: number;
  totalIncome: number;
  totalExpense: number;
  currency: string;
  incomeChange: number;
  expenseChange: number;
  interval: string;
  t: TFunction<"translation", undefined>;
}) {
  return (
    <div className="w-[31%] h-full border border-gray-200 rounded-xl p-2 shadow-lg bg-white flex flex-col">
      <div className="flex items-center gap-2 mb-1">
        <Banknote strokeWidth={2} size={24} className="text-gray-900" />
        <span className="text-gray-900 font-medium text-lg">
          {t("BALANCE_CARD.TITLE")}
        </span>
      </div>

      <div className="text-center py-4 bg-gray-50 rounded-lg shadow-sm">
        <p className="text-5xl font-semibold text-gray-900">
          {getSymbolFromCurrency(currency)} {balance}
        </p>
      </div>

      <div className="flex justify-between mt-2">
        <div className="w-[48%] p-3 h-[90%] bg-green-50 rounded-lg shadow-sm">
          <div className="text-gray-600 text-sm">
            {t("BALANCE_CARD.INCOME")}
          </div>
          <div className="text-xl font-semibold text-green-700">
            {getSymbolFromCurrency(currency)} {totalIncome}
          </div>
          <div className="flex items-center mt-2 text-green-600">
            {incomeChange >= 0 ? (
              <TrendingUp size={18} />
            ) : (
              <TrendingDown size={18} />
            )}
            <span className={`ml-1 text-sm font-medium text-green-600"`}>
              {t("BALANCE_CARD.CHANGE", {
                percentage: Math.abs(incomeChange).toFixed(2),
                direction: incomeChange >= 0 ? "↑" : "↓",
                interval:  t(`DASHBOARD.INTERVAL.${interval.toUpperCase()}`),
              })}
            </span>
          </div>
        </div>

        <div className="w-[48%] p-3 h-[90%] bg-red-50 rounded-lg shadow-sm">
          <div className="text-gray-600 text-sm">
            {t("BALANCE_CARD.EXPENSE")}
          </div>
          <div className="text-xl font-semibold text-red-700">
            {getSymbolFromCurrency(currency)} {totalExpense}
          </div>
          <div className="flex items-center mt-2 text-red-600">
            {expenseChange >= 0 ? (
              <TrendingUp size={18} />
            ) : (
              <TrendingDown size={18} />
            )}
            <span className={`ml-1 text-sm font-medium text-red-600`}>
              {t("BALANCE_CARD.CHANGE", {
                percentage: Math.abs(expenseChange).toFixed(2),
                direction: expenseChange >= 0 ? "↑" : "↓",
                interval: t(`DASHBOARD.INTERVAL.${interval.toUpperCase()}`),
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
