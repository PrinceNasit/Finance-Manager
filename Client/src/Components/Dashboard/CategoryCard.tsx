import { ChevronDown, SquareStack } from "lucide-react";
import { useEffect, useState } from "react";
import PieCharts from "./Charts/PieCharts";
import { TFunction } from "i18next";
const options = [
  { label: "All", value: "All" },
  { label: "Income", value: "income" },
  { label: "Expense", value: "expense" },
];
export default function CategoryCard({
  incomeDataByCategory,
  expenseDataByCategory,
  t
}: {
  incomeDataByCategory: [
    {
      amount: number;
      category: string;
    }
  ];
  expenseDataByCategory: [
    {
      amount: number;
      category: string;
    }
  ];
  t:TFunction<"translation", undefined>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("All");
  const [data, setData] = useState<{ amount: number; category: string }[]>([]);
  const mergeCategories = (
    incomeData: { category: string; amount: number }[],
    expenseData: { category: string; amount: number }[]
  ) => {
    const categoryMap = new Map<string, number>();

    incomeData?.forEach(({ category, amount }) => {
      categoryMap.set(category, (categoryMap.get(category) || 0) + amount);
    });
    expenseData?.forEach(({ category, amount }) => {
      categoryMap.set(category, (categoryMap.get(category) || 0) + amount);
    });
    return Array.from(categoryMap, ([category, amount]) => ({
      category,
      amount,
    }));
  };

  useEffect(() => {
    if (selectedOption === "All") {
      setData(mergeCategories(incomeDataByCategory, expenseDataByCategory));
    } else if (selectedOption === "Income") {
      setData(incomeDataByCategory);
    } else setData(expenseDataByCategory);
  }, [selectedOption, incomeDataByCategory, expenseDataByCategory]);
  return (
    <div className="w-[31%] h-full border border-gray-100 rounded-xl p-1">
      <div className="w-[90%] mx-auto text-sm h-[12%] flex justify-between">
        <div className="w-[50%] h-full text-gray-500 gap-[2%] flex">
          <SquareStack
            strokeWidth={2}
            size={18}
            className="mt-[10%]"
            color="black"
          />
          <span className="text-gray-900 font-medium mt-[6%]">
           {t("DASHBOARD.MY_CATEGORY")}
          </span>
        </div>
        <div className="relative w-[45%] text-gray-700 text-sm">
          <div
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex items-center justify-between cursor-pointer bg-white px-3 py-2 rounded-md shadow border border-gray-200"
          >
            <div className="flex h-[60%] items-center gap-2">
              <span>{selectedOption}</span>
            </div>
            <ChevronDown
              size={18}
              className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </div>

          {isOpen && (
            <div className="absolute top-full mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg z-10">
              {options.map((option) => (
                <div
                  key={option.value}
                  onClick={() => {
                    setSelectedOption(option.label);
                    setIsOpen(false);
                  }}
                  className="px-3 py-2 cursor-pointer hover:bg-gray-100 transition"
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <PieCharts data={data} />
    </div>
  );
}
