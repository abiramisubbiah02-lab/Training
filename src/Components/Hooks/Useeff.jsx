import React, { useEffect, useState } from 'react';

const Useeff = () => {

  const [expense, setExpense] = useState(() => {
    const data = localStorage.getItem('expense');
    if (!data || data === "undefined") return [];
    return JSON.parse(data);
  });

  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    localStorage.setItem('expense', JSON.stringify(expense));
  }, [expense]);

  const addtask = () => {
    if (amount === '' || category === '') return;

    setExpense(prev => {
      const existing = prev.find(item => item.category === category);

      if (existing) {
        // add amount to existing category
        return prev.map(item =>
          item.category === category
            ? { ...item, amount: item.amount + Number(amount) }
            : item
        );
      }

      // create new category
      return [
        ...prev,
        {
          id: Date.now(),
          category: category,
          amount: Number(amount)
        }
      ];
    });

    setAmount('');
    setCategory('');
  };

  return (
    <div>
      <h3>Expense List</h3>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Expense</option>
        <option value="Food">Food</option>
        <option value="Loan">Loan</option>
        <option value="Rent">Rent</option>
        <option value="Others">Others</option>
      </select>

      <br /><br />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addtask}>Submit</button>

      <ul>
        {expense.map(item => (
          <li key={item.id}>
            <strong>{item.category}</strong> : ₹{item.amount}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Useeff;
