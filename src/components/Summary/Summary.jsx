import React from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

export default function Summary({
  expenses,
}) {
  const data = [
    {
      name: "Food",
      value: expenses
        .filter((e) => e.category === "food")
        .reduce(
          (acc, item) =>
            acc + Number(item.price),
          0
        ),
    },
    {
      name: "Travel",
      value: expenses
        .filter((e) => e.category === "travel")
        .reduce(
          (acc, item) =>
            acc + Number(item.price),
          0
        ),
    },
    {
      name: "Entertainment",
      value: expenses
        .filter(
          (e) =>
            e.category === "entertainment"
        )
        .reduce(
          (acc, item) =>
            acc + Number(item.price),
          0
        ),
    },
  ];

  const COLORS = [
    "#FF6384",
    "#36A2EB",
    "#FFCE56",
  ];

  return (
    <div>
      <h2>Expense Summary</h2>

      <PieChart width={300} height={300}>
        <Pie
          data={data}
          cx={150}
          cy={150}
          outerRadius={100}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={
                COLORS[
                  index % COLORS.length
                ]
              }
            />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>
    </div>
  );
}