import { ChevronRight, Receipt, User } from "lucide-react";
import React from "react";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../Store/store";
import { getDashboardFilters } from "../../Selectors/Selector";
import { setFilters } from "../../Store/Dashboard/dashboardSlice";
import { TFunction } from "i18next";

const timeOptions = [
  { value: "All", label: "All" },
  { value: "week", label: "Last Week" },
  { value: "day", label: "Last Day" },
  { value: "month", label: "Last Month" },
];

interface transaction {
  id: number;
  amount: number;
  type: string;
  description: string;
  category: string;
  date: string;
  accountId: number;
  from: number;
  to: number;
}

export default function RecentTransactions({
  recentTransactions,
  t
}: {
  recentTransactions: transaction[];
  t:TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const filters = useSelector(getDashboardFilters);

  return (
    <div className="w-[30%] h-full border border-gray-100 rounded-xl p-1">
      <div className="w-[90%] mx-auto text-sm h-[12%] flex justify-between">
        <div className="w-[50%] h-full text-gray-500 gap-[2%] flex">
          <Receipt
            strokeWidth={2}
            size={20}
            className="mt-[6%]"
            color="black"
          />
          <span className="text-gray-900 font-medium text-sm">
            {t("DASHBOARD.RECENT_TRANSACTIONS")}
          </span>
        </div>
        <div className="w-[45%] z-0">
          <Select
            options={timeOptions}
            className="react-select-container z-0"
            classNamePrefix="react-select"
            defaultValue={timeOptions[0]}
            isSearchable={false}
            onChange={(e: any) => {
              dispatch(setFilters({ duration: e.value }));
            }}
            styles={{
              control: (base) => ({
                ...base,
                borderRadius: "5px",
                borderColor: "#ccc",
                boxShadow: "none",
                zIndex: 0,
                "&:hover": { borderColor: "#888" },
              }),
              dropdownIndicator: (base) => ({
                ...base,
                color: "black",
                zIndex:0
              }),
              option: (base, { isSelected }) => ({
                ...base,
                backgroundColor: isSelected ? "#DBEAFE" : "white",
                color: isSelected ? "white" : "black",
                padding: "10px",
                "&:hover": { backgroundColor: "#93C5FD" },
              }),
            }}
          />
        </div>
      </div>

      <div className="w-[90%] mx-auto mt-[5%] h-[10%] bg-gray-100 flex rounded-sm cursor-pointer">
        {["All", "Income", "Expense"].map((type) => (
          <div
            key={type}
            className={`w-[32%] h-[85%] flex items-center m-auto justify-center ${
              filters.type === type ? "bg-white text-black" : "text-gray-400"
            }`}
            onClick={() => dispatch(setFilters({ type }))}
          >
            {type}
          </div>
        ))}
      </div>

      <hr className="mt-[2%] text-gray-200" />

      <div className="w-[90%] mt-[2%] mx-auto h-[70%]">
        {recentTransactions?.map((transaction, index) => (
          <div key={index} className="w-full h-[25%] gap-2 mt-[5%] flex">
            <div className="w-[70%] flex gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <User />
              </div>
              <div className="flex flex-col">
                <div className="text-gray-900 text-sm">
                  {transaction.category}
                </div>
                <div className="text-gray-400 text-xs">
                  {transaction.description}
                </div>
              </div>
            </div>
            <div className="w-[30%] flex items-center justify-center">
              <div className="flex flex-col">
                <div className="text-gray-900 text-xs">
                  ${Number(transaction.amount).toFixed(2)}
                </div>
                <div className="text-gray-400 text-xs">
                  {`${String(
                    new Date(transaction.date).getMonth() + 1
                  ).padStart(2, "0")}/${String(
                    new Date(transaction.date).getDate()
                  ).padStart(2, "0")}`}
                </div>
              </div>
              {/* <ChevronRight size={18} className="ml-[1%]" /> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
