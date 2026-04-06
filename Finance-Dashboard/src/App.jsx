import React from 'react';
import { ExpenseProvider } from './context/ExpenseContext.jsx';
import RoleSelector from './components/RoleSelector.jsx';
import Dashboard from './components/Dashboard.jsx';
import TransactionsTable from './components/TransactionsTable.jsx';
import AddTransactionForm from './components/AddTransactionForm.jsx';
import Insights from './components/Insights.jsx';
import './App.css';

function App() {
  return (
    <ExpenseProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center py-8 px-2">
        <div className="w-full max-w-5xl bg-white/90 rounded-2xl shadow-2xl p-6 md:p-10 flex flex-col gap-8">
          <h1 className="text-4xl font-extrabold mb-2 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 drop-shadow-lg">
            Finance Dashboard
          </h1>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">
            <RoleSelector />
            <span className="text-xs text-gray-400 text-center md:text-right">
              Role-based access: Viewer can only view, Admin can add/edit
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Dashboard />
            <Insights />
          </div>
          <AddTransactionForm />
          <div className="bg-white/80 rounded-xl shadow-lg p-4">
            <TransactionsTable />
          </div>
        </div>
      </div>
    </ExpenseProvider>
  );
}

export default App;
