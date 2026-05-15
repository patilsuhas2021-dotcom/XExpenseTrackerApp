import React, { useState } from "react";
import { useSnackbar } from "notistack";

export default function ExpenseForm({
  setIsOpen,
  walletBalance,
  setWalletBalance,
  expenses,
  setExpenses,
  editExpense,
}) {
  const { enqueueSnackbar } = useSnackbar();

  const [formData, setFormData] = useState(
    editExpense || {
      title: "",
      price: "",
      category: "",
      date: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = Number(formData.price);

    if (amount > walletBalance && !editExpense) {
      enqueueSnackbar(
        "Insufficient Wallet Balance",
        {
          variant: "error",
        }
      );

      return;
    }

    if (editExpense) {
      const difference =
        Number(editExpense.price) - amount;

      setWalletBalance((prev) => prev + difference);

      const updated = expenses.map((item) =>
        item.id === editExpense.id
          ? { ...formData, id: editExpense.id }
          : item
      );

      setExpenses(updated);
    } else {
      const newExpense = {
        ...formData,
        id: Date.now(),
      };

      setExpenses((prev) => [newExpense, ...prev]);

      setWalletBalance(
        (prev) => prev - amount
      );
    }

    setFormData({
      title: "",
      price: "",
      category: "",
      date: "",
    });

    setIsOpen(false);
  };

  return (
    <div>
      <h2>
        {editExpense
          ? "Edit Expense"
          : "Add Expense"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">
            Select Category
          </option>

          <option value="food">
            Food
          </option>

          <option value="travel">
            Travel
          </option>

          <option value="entertainment">
            Entertainment
          </option>
        </select>

        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Add Expense
        </button>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}