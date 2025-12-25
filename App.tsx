
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AgentManager from './components/AgentManager';
import KnowledgeBase from './components/KnowledgeBase';
import ChatSimulator from './components/ChatSimulator';
import { ViewType, Agent, KnowledgeItem } from './types';
import { INITIAL_AGENTS, INITIAL_KNOWLEDGE } from './constants';
import { Bell, Search } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewType>('dashboard');
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [knowledge, setKnowledge] = useState<KnowledgeItem[]>(INITIAL_KNOWLEDGE);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'agents':
        return <AgentManager agents={agents} setAgents={setAgents} />;
      case 'knowledge':
        return <KnowledgeBase knowledge={knowledge} setKnowledge={setKnowledge} />;
      case 'simulator':
        return <ChatSimulator agents={agents} knowledge={knowledge} />;
      case 'analytics':
        return <Dashboard />; // Using Dashboard for demo analytics as well
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Navbar */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search across workspace..." 
              className="w-full pl-10 pr-4 py-1.5 bg-slate-50 border border-slate-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-emerald-600 uppercase">System Active</span>
            </div>
            
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-8 w-px bg-slate-100 mx-2"></div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 leading-tight">Omni Store Inc.</p>
                <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">Enterprise</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
                O
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 flex-1 overflow-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
