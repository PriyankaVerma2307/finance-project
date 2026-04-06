import React, { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.jsx';

const Insights = () => {
  const { transactions } = useContext(ExpenseContext);
  if (!transactions.length) return (
    <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl shadow text-center text-gray-400">No insights available.</div>
  );

  // Highest spending category
  const expenseCategories = transactions.filter(t => t.type === 'Expense');
  const categoryTotals = {};
  expenseCategories.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });
  const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  // Month comparison
  const now = new Date();
  const thisMonth = now.toISOString().slice(0, 7);
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = lastMonthDate.toISOString().slice(0, 7);
  const thisMonthTotal = expenseCategories.filter(t => t.date.slice(0, 7) === thisMonth).reduce((sum, t) => sum + t.amount, 0);
  const lastMonthTotal = expenseCategories.filter(t => t.date.slice(0, 7) === lastMonth).reduce((sum, t) => sum + t.amount, 0);

  // Simple observation
  let observation = '';
  if (highestCategory) {
    observation = `Food pe sabse zyada kharcha`;
    if (highestCategory[0] !== 'Food') {
      observation = `${highestCategory[0]} pe sabse zyada kharcha`;
    }
  }

  return (
    <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl shadow flex flex-col gap-3">
      <div className="font-semibold text-pink-700 flex items-center gap-2">
        <span>🥇</span> Highest spending category:
      </div>
      <div className="text-blue-600 text-lg font-bold">{highestCategory ? `${highestCategory[0]} (₹${highestCategory[1]})` : 'N/A'}</div>
      <div className="font-semibold mt-2 text-purple-700 flex items-center gap-2">
        <span>📅</span> Month comparison:
      </div>
      <div className="text-sm">This month: <span className="font-bold text-blue-700">₹{thisMonthTotal}</span> | Last month: <span className="font-bold text-pink-700">₹{lastMonthTotal}</span></div>
      <div className="font-semibold mt-2 text-blue-700 flex items-center gap-2">
        <span>📊</span> Simple observation:
      </div>
      <div className="italic">{observation}</div>
    </div>
  );
};

export default Insights;
