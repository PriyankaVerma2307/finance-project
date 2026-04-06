import React, { useContext, useState } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.jsx';

const TransactionsTable = () => {
  const { transactions } = useContext(ExpenseContext);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [filterType, setFilterType] = useState('All');

  const filtered = transactions
    .filter(t =>
      (filterType === 'All' || t.type === filterType) &&
      (t.category?.toLowerCase().includes(search.toLowerCase()) || t.amount?.toString().includes(search) || t.date?.includes(search))
    )
    .sort((a, b) => {
      if (sortBy === 'amount') return b.amount - a.amount;
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      return 0;
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-2 mb-2">
        <input
          className="border p-2 rounded w-full md:w-1/3 focus:ring-2 focus:ring-blue-300"
          placeholder="Search by category, amount, date"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="border p-2 rounded focus:ring-2 focus:ring-blue-300" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
        <select className="border p-2 rounded focus:ring-2 focus:ring-blue-300" value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-xl shadow">
        <table className="w-full table-auto border-collapse bg-white/90">
          <thead>
            <tr className="bg-gradient-to-r from-blue-100 to-purple-100">
              <th className="p-3 border-b font-semibold text-gray-700">Date</th>
              <th className="p-3 border-b font-semibold text-gray-700">Amount</th>
              <th className="p-3 border-b font-semibold text-gray-700">Category</th>
              <th className="p-3 border-b font-semibold text-gray-700">Type</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="4" className="text-center p-4 text-gray-400">No transactions found.</td></tr>
            ) : (
              filtered.map((t, i) => (
                <tr key={i} className="hover:bg-blue-50 transition">
                  <td className="p-3 border-b">{t.date}</td>
                  <td className="p-3 border-b font-bold text-blue-700">₹{t.amount}</td>
                  <td className="p-3 border-b">{t.category}</td>
                  <td className="p-3 border-b">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${t.type === 'Income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{t.type}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;
