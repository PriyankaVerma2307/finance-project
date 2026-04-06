import React, { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

const RoleSelector = () => {
  const { role, setRole } = useContext(ExpenseContext);
  return (
    <div className="flex items-center gap-2 bg-white/80 rounded-lg shadow px-3 py-2">
      <label className="font-medium text-gray-700">Role:</label>
      <select
        value={role}
        onChange={e => setRole(e.target.value)}
        className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      >
        <option value="Viewer">Viewer 👀</option>
        <option value="Admin">Admin 🛠️</option>
      </select>
    </div>
  );
};

export default RoleSelector;
