import {
  ChevronDown,
  CreditCard,
  MoveDownIcon,
  MoveDownLeft,
  MoveUpLeft,
  MoveUpRight,
} from "lucide-react";
import React from "react";
import LineCharts from "./Charts/LineCharts";
import getSymbolFromCurrency from "currency-symbol-map";
import { TFunction } from "i18next";

export default function TransactionsCard({
  incomeExpenseData,
  t
}: {
  incomeExpenseData: [{ income: number; expense: number; date: string }];
  t:TFunction<"translation", undefined>;
}) {
  // console.log(totalExpense,totalIncome)
  return (
    <div className="w-[64%] h-full border border-gray-100 rounded-xl p-1">
      <div className="w-[96%] h-[7.5%] flex justify-between mx-auto">
        <div className="w-[40%] h-full text-gray-500 gap-[2%] flex">
          <CreditCard color="black" />
          <span className="text-gray-900 font-medium">{t("DASHBOARD.MY_TRANSACTIONS")}</span>
        </div>
        <div className="flex w-[50%]">
          <div className="w-[25%] h-full flex items-center text-xs justify-center gap-2">
            <div className="bg-blue-400 rounded-full h-2 w-2"></div>
            {t("BALANCE_CARD.INCOME")}
          </div>
          <div className="w-[25%] h-full flex items-center text-xs justify-center gap-2">
            <div className="bg-black rounded-full h-2 w-2"></div>
            {t("BALANCE_CARD.EXPENSE")}
          </div>
        </div>
        <div className="w-[30%] h-full flex items-center justify-center gap-2"></div>
      </div>
      <hr className="mt-[1%] mx-auto text-gray-200" />
      <LineCharts data={incomeExpenseData} />
    </div>
  );
}
