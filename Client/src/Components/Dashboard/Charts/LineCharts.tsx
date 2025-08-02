import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


export default function LineCharts({
  data,
}: {
  data: [{ income: number; expense: number; date: string }];
}) {
  return (
    <div className="mt-[2%]">
      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={data}>
          <XAxis
            axisLine={false}
            tickLine={false}
            dataKey={"date"}
            style={{ fontSize: "12px" }}
            tickMargin={16}
          />
          <YAxis />
          <Tooltip />
          <Line
            dot={false}
            type="monotone"
            dataKey="income"
            stroke="#60A5FA"
            strokeWidth={2}
            className="drop-shadow-sm"
          />
          <Line
            dot={false}
            type="monotone"
            dataKey="expense"
            stroke="black"
            strokeWidth={2}
            className="drop-shadow-sm"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
