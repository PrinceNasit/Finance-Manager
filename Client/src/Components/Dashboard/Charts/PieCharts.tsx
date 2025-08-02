import  { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A28EF2",
  "#F28EA2",
];

export default function PieCharts({
  data,
}: {
  data: { category: string; amount: number }[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const fixedData = data.map((item) => ({
    ...item,
    amount: Number(item.amount), 
  }));

  return (
    <div className="bg-white p-1  w-full flex flex-col items-center">
      <PieChart width={225} className="mt-[2%]" height={225}>
        <Pie
          data={fixedData}
          dataKey="amount"
          nameKey="category"
          cx="50%"
          cy="50%"
          outerRadius={90}
          innerRadius={50}
          paddingAngle={3}
          onMouseEnter={(_, index) => setActiveIndex(index)}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {fixedData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
              stroke={activeIndex === index ? "black" : "none"}
              strokeWidth={activeIndex === index ? 2 : 1}
              style={{
                transition: "all 0.3s ease-in-out",
                transform: activeIndex === index ? "scale(1.05)" : "scale(1)",
                opacity: activeIndex === index ? 1 : 0.6,
              }}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend
          iconType="circle"
          layout="horizontal"
          align="center"
          wrapperStyle={{
            fontSize: "10px",
          }}
        />
      </PieChart>
    </div>
  );
}