import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Header() {
  const { user, setUser } = useUser();
  const handleLogout = () => setUser(null);

  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl text-blue-600 hover:underline">EventHub</Link>
      <div className="space-x-4">
        {user ? (
          <>
            <span className="text-gray-800">Hello, {user.name}</span>
            <button onClick={handleLogout} className="text-gray-800 hover:text-red-500">Logout</button>
          </>
        ) : (
          <Link to="/login" className="text-gray-800 hover:text-blue-500">Login</Link>
        )}
      </div>
    </nav>
  );
}
