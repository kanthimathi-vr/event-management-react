import React from 'react';
import Header from './components/Header';
import AppRouter from './router/AppRouter';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <AppRouter />
    </div>
  );
}
