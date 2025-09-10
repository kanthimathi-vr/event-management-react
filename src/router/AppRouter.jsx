import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import EventList from '../pages/EventList';
import EventDetails from '../pages/EventDetails';
import Register from '../pages/Register';
import Profile from '../pages/Profile';
import Login from '../pages/Login';
import { useUser } from '../context/UserContext';

export default function AppRouter() {
  const { user } = useUser();

  return (
    <Routes>
      <Route path="/" element={<EventList />} />
      <Route path="/events/:eventId" element={<EventDetails />} />
      <Route path="/events/:eventId/register" element={user ? <Register /> : <Navigate to="/login" />} />
      <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<p className="p-6">Not Found</p>} />
    </Routes>
  );
}
