
import React, { useState } from 'react';
import { ProjectProvider } from './context/ProjectContext';
import InitiationDashboard from './components/InitiationDashboard';
import GovernanceModule from './components/GovernanceModule';
import StakeholderRegistry from './components/StakeholderRegistry';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'governance' | 'stakeholders'>('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
    )},
    { id: 'governance', label: '1.1 Governance', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    )},
    { id: 'stakeholders', label: '5.1 Stakeholders', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
    )},
  ];

  return (
    <ProjectProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-slate-900 text-white md:sticky md:top-0 md:h-screen flex flex-col z-40">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-pink-600 rounded flex items-center justify-center font-bold text-xl">L</div>
              <h1 className="text-lg font-bold tracking-tight">Launchpad</h1>
            </div>
            
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === item.id 
                      ? 'bg-white text-slate-900 font-bold shadow-lg shadow-black/20 translate-x-1' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="mt-auto p-6 border-t border-slate-800">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2">Power User</div>
            <div className="flex items-center gap-3">
              <img src="https://picsum.photos/seed/pmo/32/32" alt="Avatar" className="w-8 h-8 rounded-full border border-slate-700" />
              <div className="overflow-hidden">
                <div className="text-sm font-bold truncate">PMO Director</div>
                <div className="text-[10px] text-slate-500 truncate">Vargas Method certified</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-10 lg:p-16 max-w-7xl mx-auto w-full">
          <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <nav className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-1">
                <span>Vargas Framework</span>
                <span className="text-slate-300">/</span>
                <span className={activeTab === 'governance' ? 'text-slate-900' : activeTab === 'stakeholders' ? 'text-pink-600' : 'text-slate-500'}>
                  {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                </span>
              </nav>
              <h1 className="text-3xl font-black text-slate-900">
                {activeTab === 'dashboard' && 'Initiation Intelligence'}
                {activeTab === 'governance' && 'Project Governance'}
                {activeTab === 'stakeholders' && 'Stakeholder Identification'}
              </h1>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Live Sync Enabled
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
            {activeTab === 'dashboard' && <InitiationDashboard />}
            {activeTab === 'governance' && <GovernanceModule />}
            {activeTab === 'stakeholders' && <StakeholderRegistry />}
          </div>
        </main>
      </div>

      {/* Floating Action Hint */}
      <div className="fixed bottom-6 right-6 hidden lg:block group">
        <div className="bg-slate-900 text-white p-4 rounded-full shadow-2xl flex items-center gap-3 cursor-pointer hover:pr-8 transition-all overflow-hidden max-w-[60px] hover:max-w-[300px]">
          <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          <span className="whitespace-nowrap font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">Framework Documentation</span>
        </div>
      </div>
    </ProjectProvider>
  );
};

export default App;
