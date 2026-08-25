import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Skills from './pages/Skills';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import { Recommendations } from './components/Recommendations';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-500/30 overflow-x-hidden flex flex-col justify-between">
      <div>
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          {activeTab === 'home' && <Home />}
          {activeTab === 'jobs' && <Jobs />}
          {activeTab === 'skills' && <Skills />}
          {activeTab === 'profile' && <Profile />}
          {activeTab === 'dashboard' && <Dashboard />}
        </main>
      </div>

      <Footer />
      <Recommendations/>
    </div>
  );
}