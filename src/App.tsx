import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Index } from './pages/Index';
import { Dashboard } from './pages/Dashboard';
import { TradePage } from './pages/TradePage';
import { MyTokens } from './pages/MyTokens';
import { AdminPanel } from './pages/AdminPanel';
import { Notifications } from './pages/Notifications';
export function App() {
  return <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/trade-page" element={<TradePage />} />
        <Route path="/my-tokens" element={<MyTokens />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>;
}