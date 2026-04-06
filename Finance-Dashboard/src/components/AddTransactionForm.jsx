import React, { useContext, useState } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.jsx';

const AddTransactionForm = () => {
  const { role, setTransactions, transactions } = useContext(ExpenseContext);
  const [form, setForm] = useState({
    date: '',
    amount: '',
    category: '',
    type: 'Expense',
  });

  if (role !== 'Admin') return null;

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setTransactions([
      ...transactions,
      { ...form, amount: parseFloat(form.amount) }
    ]);
    setForm({ date: '', amount: '', category: '', type: 'Expense' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl shadow flex flex-col gap-4 mb-4">
      <div className="flex flex-col md:flex-row gap-4">
        <input name="date" type="date" value={form.date} onChange={handleChange} required className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-300" />
        <input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="Amount" required className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-300" />
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <input name="category" type="text" value={form.category} onChange={handleChange} placeholder="Category" required className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-300" />
        <select name="type" value={form.type} onChange={handleChange} className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-300">
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>
      </div>
      <button type="submit" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:scale-105 transition-transform">Add Transaction</button>
    </form>
  );
};

export default AddTransactionForm;
