import React from "react";
import {
  RadialBarChart,
  RadialBar,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface BudgetCardData {
  category: string;
  spentPercentage: number;
  fill: string;
}

const categoryColors: { [key: string]: string } = {
  rent: "#FF5733", // Red
  food: "#00C49F", // Green
  entertainment: "#FFBB28", // Yellow
  travel: "#8884d8", // Blue
  shopping: "#FF69B4", // Pink
};

const style = {
  top: "50%",
  right: 0,
  transform: "translate(0, -50%)",
  lineHeight: "24px",
};

export default function RadialBarCharts({
  budgetSpentData,
}: {
  budgetSpentData: BudgetCardData[];
}) {
  const chartData = budgetSpentData?.map((item) => ({
    ...item,
    fill: categoryColors[item.category.toLowerCase()] || "#888888",
  }));

  return (
    <div className=" bg-white">
      <ResponsiveContainer width="100%" height={200}>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="30%"
          outerRadius="90%"
          barSize={8}
          data={chartData}
          startAngle={90}
          endAngle={-270}
        >
          <RadialBar
            dataKey="spentPercentage"
            background
            cornerRadius={10} // Rounded bars for a modern UI
            label={{
              position: "insideStart",
              fill: "#fff",
              fontSize: 12,
              formatter: (_: any, entry?: { payload?: BudgetCardData }) =>
                entry?.payload?.category || "", // Safely access category
            }}
          />
          <Tooltip
            formatter={(value, name, props) => [
              `${value}% used`,
              props?.payload?.category || "Unknown",
            ]}
            wrapperStyle={{
              backgroundColor: "#fff",
              borderRadius: "8px",
              padding: "8px",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          />
          <Legend
            iconSize={12}
            layout="vertical"
            verticalAlign="middle"
            wrapperStyle={style}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}
