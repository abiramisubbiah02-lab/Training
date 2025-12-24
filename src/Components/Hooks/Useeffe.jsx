import React, { useEffect, useState } from "react";
import "./ExpenseTracker.css";

const Useeffe = () => {

  const [expenses, setExpenses] = useState(() => {
    const data = localStorage.getItem("expenses");
    return data ? JSON.parse(data) : [];
  });

  const [form, setForm] = useState({
    date: "",
    desc: "",
    category: "Food",
    amount: "",
  });

  
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addExpense = () => {
    if (!form.date || !form.desc || !form.amount) return;

    setExpenses([
      ...expenses,
      { ...form, amount: Number(form.amount) }
    ]);

    setForm({
      date: "",
      desc: "",
      category: "Food",
      amount: "",
    });
  };

  const deleteExpense = (index) => {
    const updated = expenses.filter((_, i) => i !== index);
    setExpenses(updated);
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryTotal = (cat) =>
    expenses
      .filter(e => e.category === cat)
      .reduce((s, e) => s + e.amount, 0);

  return (
    <div className="container">
      <h2>Expense Tracker</h2>

      {/* Form */}
      <div className="form">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          type="text"
          name="desc"
          placeholder="Description"
          value={form.desc}
          onChange={handleChange}
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Food</option>
          <option>Rent</option>
          <option>Medical</option>
          <option>Other</option>
        </select>

        <input
          type="number"
          name="amount"
          placeholder="₹ Amount"
          value={form.amount}
          onChange={handleChange}
        />

        <button onClick={addExpense}>Add Expense</button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((e, i) => (
            <tr key={i}>
              <td>{e.date}</td>
              <td>{e.desc}</td>
              <td>{e.category}</td>
              <td>₹ {e.amount}</td>
              <td>
                <button
                  className="delete"
                  onClick={() => deleteExpense(i)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Total Expenses: ₹ {total}</h4>

      {/* Category Bars */}
      {["Food", "Rent", "Medical", "Other"].map(cat => {
        const catTotal = categoryTotal(cat);
        const percent = total ? ((catTotal / total) * 100).toFixed(0) : 0;

        return (
          <div key={cat} className="bar-row">
            <span>{cat}: ₹ {catTotal}</span>

            <div className="bar">
              <div
                className={`fill ${cat.toLowerCase()}`}
                style={{ width: `${percent}%` }}
              ></div>
            </div>

            <span>{percent}%</span>
          </div>
        );
      })}
    </div>
  );
};

export default  Useeffe;
