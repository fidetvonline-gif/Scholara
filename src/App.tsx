/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AuthPage from './pages/Auth';
import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Marketplace from './components/Marketplace';
import CampusHub from './components/CampusHub';
import StudyCircles from './components/StudyCircles';
import Research from './components/Research';
import Opportunities from './components/Opportunities';
import Services from './components/Services';
import Governance from './components/Governance';
import Widgets from './components/Widgets';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('Home Feed');

  const renderContent = () => {
    switch (activeTab) {
      case 'Home Feed': return <Feed />;
      case 'Campus Hub': return <CampusHub />;
      case 'Study Circles': return <StudyCircles />;
      case 'Marketplace': return <Marketplace />;
      case 'Research': return <Research />;
      case 'Opportunities': return <Opportunities />;
      case 'Services': return <Services />;
      case 'Governance': return <Governance />;
      default: return <div className="flex-1 p-6 text-2xl font-bold">{activeTab}</div>;
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Header />
      <main className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        {renderContent()}
        <Widgets />
      </main>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route path="/auth" element={!session ? <AuthPage /> : <Navigate to="/" />} />
        <Route path="/" element={session ? <Dashboard /> : <Navigate to="/auth" />} />
      </Routes>
    </BrowserRouter>
  );
}
