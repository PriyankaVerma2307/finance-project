import React, { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.jsx';
// If recharts is installed, import:
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#60a5fa', '#f87171', '#34d399', '#fbbf24', '#a78bfa', '#f472b6'];

const icons = {
  balance: (
    <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 0V4m0 16v-4" /></svg>
  ),
  income: (
    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-7 7m7-7l7 7" /></svg>
  ),
  expense: (
    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m0 0l7-7m-7 7l-7-7" /></svg>
  ),
};

const Dashboard = () => {
  const { transactions } = useContext(ExpenseContext);

  const totalIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
  const totalBalance = totalIncome - totalExpense;

  // Prepare data for last 7 days
  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const dateStr = d.toISOString().slice(0, 10);
    const dayIncome = transactions.filter(t => t.date === dateStr && t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
    const dayExpense = transactions.filter(t => t.date === dateStr && t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
    return { date: dateStr.slice(5), Income: dayIncome, Expense: dayExpense };
  });

  // Prepare category-wise data
  const categoryMap = {};
  transactions.forEach(t => {
    if (t.type === 'Expense') {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });
  const categoryData = Object.entries(categoryMap).map(([cat, amt]) => ({ name: cat, value: amt }));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-200 to-blue-400 p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
          {icons.balance}
          <div className="text-lg font-semibold mt-2 text-blue-900">Total Balance</div>
          <div className="text-3xl font-bold text-blue-800">₹{totalBalance}</div>
        </div>
        <div className="bg-gradient-to-br from-green-200 to-green-400 p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
          {icons.income}
          <div className="text-lg font-semibold mt-2 text-green-900">Total Income</div>
          <div className="text-3xl font-bold text-green-800">₹{totalIncome}</div>
        </div>
        <div className="bg-gradient-to-br from-red-200 to-red-400 p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
          {icons.expense}
          <div className="text-lg font-semibold mt-2 text-red-900">Total Expenses</div>
          <div className="text-3xl font-bold text-red-800">₹{totalExpense}</div>
        </div>
      </div>
      {/* Charts section (replace with recharts if installed) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="font-semibold mb-4 text-blue-700 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18" /></svg>
            Last 7 Days Trend
          </div>
          {/* Replace below with BarChart from recharts for real chart */}
          <div className="h-36 flex items-end gap-2">
            {last7Days.map((d) => (
              <div key={d.date} className="flex-1 flex flex-col items-center group">
                <div className="w-5 bg-blue-400 rounded-t transition-all duration-200 group-hover:bg-blue-600" style={{ height: `${d.Income}px` }} title={`Income: ₹${d.Income}`}></div>
                <div className="w-5 bg-red-400 mt-1 rounded-t transition-all duration-200 group-hover:bg-red-600" style={{ height: `${d.Expense}px` }} title={`Expense: ₹${d.Expense}`}></div>
                <div className="text-xs mt-1 text-gray-500">{d.date}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="font-semibold mb-4 text-pink-700 flex items-center gap-2">
            <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" /></svg>
            Category-wise Expenses
          </div>
          {/* Replace below with PieChart from recharts for real chart */}
          <div className="flex flex-wrap gap-3">
            {categoryData.length === 0 ? (
              <div className="text-gray-400">No data</div>
            ) : (
              categoryData.map((cat, i) => (
                <div key={cat.name} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full shadow-sm">
                  <span className="inline-block w-3 h-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }}></span>
                  <span className="text-sm font-medium">{cat.name}: <span className="font-bold">₹{cat.value}</span></span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
