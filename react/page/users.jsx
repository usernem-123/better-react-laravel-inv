import React, { useState, useEffect } from "react";
import Layout from "../Layout";

function Content() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('/api/users')
      .then(response => response.json())
      .then(data => setUsers(data.data))
      .catch(error => console.error('Error fetching users:', error));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Users</h1>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-3 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-xs font-semibold text-gray-500 dark:text-gray-300 uppercase tracking-wider">
          <span>Name</span>
          <span>Email</span>
          <span>Role</span>
        </div>
        {/* Rows */}
        {users.map(user => (
          <div key={user.id} className="grid grid-cols-3 px-6 py-4 border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
            <p className="text-gray-800 dark:text-gray-200 font-medium">{user.name}</p>
            <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full w-fit ${user.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'}`}>
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Users() {
  return (
    <Layout>
      <Content />
    </Layout>
  );
}