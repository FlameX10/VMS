import React, { useState, useEffect } from 'react';

const ROLES = [
  { value: 'he', label: 'Host Employee' },
  { value: 'security_guard', label: 'Security Guard' },
  { value: 'security_manager', label: 'Security Manager' },
  { value: 'process_admin', label: 'Process Admin' },
];

const Login = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('he');

  useEffect(() => {
    const storedRole = localStorage.getItem('vms_role');
    const storedName = localStorage.getItem('vms_name');
    if (storedRole) setRole(storedRole);
    if (storedName) setName(storedName);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('vms_role', role);
    localStorage.setItem('vms_name', name);
    onLogin({ role, name });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-black text-gray-900 mb-6 text-center">Visitor Management System</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="mt-2 w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;


