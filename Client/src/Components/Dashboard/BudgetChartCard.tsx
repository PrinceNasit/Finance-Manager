import { ChevronDown, HandCoins } from "lucide-react";
import React, { useState } from "react";
import RadialBarCharts from "./Charts/RadialBarCharts";
import { TFunction } from "i18next";

interface BudgetCardData {
  category: string;
  spentPercentage: number;
  fill: string;
}
export default function BudgetCard({
  budgetSpentData,
  t
}: {
  budgetSpentData: BudgetCardData[];
  t:TFunction<"translation", undefined>;
}) {
  return (
    <div className="w-[31%] h-full border border-gray-100 rounded-xl p-1">
      <div className="w-[90%] mx-auto text-sm h-[12%] flex justify-between">
        <div className="w-[50%] h-full text-gray-500 gap-[2%] flex">
          <HandCoins
            strokeWidth={2}
            size={18}
            className="mt-[10%]"
            color="black"
          />
          <span className="text-gray-900 font-medium mt-[6%]">
            {t("DASHBOARD.BUDGET_SPENDING")}
          </span>
        </div>
      </div>
      <div>
      <RadialBarCharts budgetSpentData={budgetSpentData}/>
      </div>
    </div>
  );
}
