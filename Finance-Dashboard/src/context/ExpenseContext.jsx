import React, { createContext, useState } from 'react';

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [role, setRole] = useState('Viewer');
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({});

  return (
    <ExpenseContext.Provider value={{ role, setRole, transactions, setTransactions, filters, setFilters }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export default ExpenseProvider;
