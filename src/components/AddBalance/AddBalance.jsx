import React, { useState } from "react";
import { useSnackbar } from "notistack";

export default function AddBalance({
  setIsOpen,
  setWalletBalance,
}) {
  const [income, setIncome] = useState("");

  const { enqueueSnackbar } = useSnackbar();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(income) <= 0) {
      enqueueSnackbar("Income should be greater than 0", {
        variant: "warning",
      });

      return;
    }

    setWalletBalance((prev) => prev + Number(income));

    setIncome("");

    setIsOpen(false);
  };

  return (
    <div>
      <h2>Add Balance</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Income Amount"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          required
        />

        <button type="submit">
          Add Balance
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