
import React, { useState } from 'react';
import { Plus, Search, MoreVertical, Shield, Zap } from 'lucide-react';
import { Agent } from '../types';

interface AgentManagerProps {
  agents: Agent[];
  setAgents: React.Dispatch<React.SetStateAction<Agent[]>>;
}

const AgentManager: React.FC<AgentManagerProps> = ({ agents, setAgents }) => {
  const [showModal, setShowModal] = useState(false);
  const [newAgent, setNewAgent] = useState<Partial<Agent>>({
    name: '',
    description: '',
    persona: '',
    model: 'gemini-3-flash-preview',
    status: 'active'
  });

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.random().toString(36).substr(2, 9);
    const createdAgent: Agent = {
      ...newAgent as Agent,
      id,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setAgents([createdAgent, ...agents]);
    setShowModal(false);
    setNewAgent({ name: '', description: '', persona: '', model: 'gemini-3-flash-preview', status: 'active' });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">AI Agents</h2>
          <p className="text-slate-500 mt-1">Configure and manage your support personas.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors font-medium shadow-lg shadow-indigo-200"
        >
          <Plus size={20} />
          Create New Agent
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search agents by name or status..." 
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <div key={agent.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group hover:border-indigo-100 transition-all">
            <div className="flex justify-between items-start">
              <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
                {agent.model.includes('pro') ? <Shield size={24} /> : <Zap size={24} />}
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreVertical size={20} />
              </button>
            </div>
            
            <div className="mt-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900">{agent.name}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  agent.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {agent.status}
                </span>
              </div>
              <p className="text-slate-500 text-sm mt-1 line-clamp-2">{agent.description}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
              <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                {agent.model}
              </div>
              <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                Created {agent.createdAt}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">New Support Agent</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleCreateAgent} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Agent Name</label>
                <input 
                  required
                  value={newAgent.name}
                  onChange={(e) => setNewAgent({...newAgent, name: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
                  placeholder="e.g. Sales Specialist"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Short Description</label>
                <input 
                  required
                  value={newAgent.description}
                  onChange={(e) => setNewAgent({...newAgent, description: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
                  placeholder="What does this agent do?"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Persona/Instructions</label>
                <textarea 
                  required
                  rows={4}
                  value={newAgent.persona}
                  onChange={(e) => setNewAgent({...newAgent, persona: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
                  placeholder="You are a helpful assistant..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Model Selection</label>
                  <select 
                    value={newAgent.model}
                    onChange={(e) => setNewAgent({...newAgent, model: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="gemini-3-flash-preview">Gemini Flash (Fast)</option>
                    <option value="gemini-3-pro-preview">Gemini Pro (Advanced)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
                  <select 
                    value={newAgent.status}
                    onChange={(e) => setNewAgent({...newAgent, status: e.target.value as 'active' | 'draft'})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                >
                  Create Agent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentManager;
