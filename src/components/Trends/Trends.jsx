import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function Trends({
  expenses,
}) {
  const data = [
    {
      category: "Food",
      amount: expenses
        .filter((e) => e.category === "food")
        .reduce(
          (acc, item) =>
            acc + Number(item.price),
          0
        ),
    },
    {
      category: "Travel",
      amount: expenses
        .filter((e) => e.category === "travel")
        .reduce(
          (acc, item) =>
            acc + Number(item.price),
          0
        ),
    },
    {
      category: "Entertainment",
      amount: expenses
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

  return (
    <div>
      <h2>Expense Trends</h2>

      <BarChart width={400} height={300} data={data}>
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="amount" fill="#8884d8" />
      </BarChart>
    </div>
  );
}