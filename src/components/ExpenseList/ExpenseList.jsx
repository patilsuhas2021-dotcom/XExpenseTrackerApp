import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function ExpenseList({
  expenses,
  handleDelete,
  handleEdit,
}) {
  return (
    <div>
      <h2>Recent Transactions</h2>

      {expenses.length === 0 ? (
        <p>No Expenses Added</p>
      ) : (
        expenses.map((item) => (
          <div key={item.id} className="expense-item">
            <div>
              <h3>{item.title}</h3>
              <p>{item.date}</p>
            </div>

            <div className="actions">
              <p>${item.price}</p>

              <button
                type="button"
                onClick={() => handleEdit(item)}
              >
                <FaEdit />
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDelete(item.id)
                }
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}