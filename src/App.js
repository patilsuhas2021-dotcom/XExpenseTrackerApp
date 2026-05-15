import React, { useEffect, useState } from "react";
import Modal from "react-modal";

import "./App.css";

import AddBalance from "./components/AddBalance/AddBalance";
import ExpenseForm from "./components/ExpenseForm/ExpenseForm";
import ExpenseList from "./components/ExpenseList/ExpenseList";
import Summary from "./components/Summary/Summary";
import Trends from "./components/Trends/Trends";

Modal.setAppElement("#root");

function App() {
  const [walletBalance, setWalletBalance] = useState(() => {
    return Number(localStorage.getItem("walletBalance")) || 5000;
  });

  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  });

  const [isBalanceOpen, setIsBalanceOpen] = useState(false);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);

  const [editExpense, setEditExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem("walletBalance", walletBalance);
  }, [walletBalance]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const totalExpense = expenses.reduce(
    (acc, item) => acc + Number(item.price),
    0
  );

  const handleDelete = (id) => {
    const item = expenses.find((expense) => expense.id === id);

    setWalletBalance((prev) => prev + Number(item.price));

    const updated = expenses.filter((expense) => expense.id !== id);

    setExpenses(updated);
  };

  const handleEdit = (expense) => {
    setEditExpense(expense);
    setIsExpenseOpen(true);
  };

  return (
    <div className="app">
      <h1>Expense Tracker</h1>

      <div className="top-section">
        <div className="wallet-card">
          <h2>
            Wallet Balance: <span>${walletBalance}</span>
          </h2>

          <button
            type="button"
            className="income-btn"
            onClick={() => setIsBalanceOpen(true)}
          >
            + Add Income
          </button>
        </div>

        <div className="expense-card">
          <h2>
            Expenses: <span>${totalExpense}</span>
          </h2>

          <button
            type="button"
            className="expense-btn"
            onClick={() => {
              setEditExpense(null);
              setIsExpenseOpen(true);
            }}
          >
            + Add Expense
          </button>
        </div>
      </div>

      <div className="charts-section">
        <Summary expenses={expenses} />
        <Trends expenses={expenses} />
      </div>

      <ExpenseList
        expenses={expenses}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />

      <Modal
        isOpen={isBalanceOpen}
        onRequestClose={() => setIsBalanceOpen(false)}
        className="modal"
        overlayClassName="overlay"
      >
        <AddBalance
          setIsOpen={setIsBalanceOpen}
          setWalletBalance={setWalletBalance}
        />
      </Modal>

      <Modal
        isOpen={isExpenseOpen}
        onRequestClose={() => setIsExpenseOpen(false)}
        className="modal"
        overlayClassName="overlay"
      >
        <ExpenseForm
          setIsOpen={setIsExpenseOpen}
          walletBalance={walletBalance}
          setWalletBalance={setWalletBalance}
          expenses={expenses}
          setExpenses={setExpenses}
          editExpense={editExpense}
        />
      </Modal>
    </div>
  );
}

export default App;