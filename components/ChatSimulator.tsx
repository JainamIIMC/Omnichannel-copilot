
import React, { useState, useRef, useEffect } from 'react';
// Added MessageSquare to imports
import { Send, Bot, User, Sparkles, AlertCircle, MessageSquare } from 'lucide-react';
import { Agent, KnowledgeItem, Message } from '../types';
import { getGeminiResponse } from '../services/geminiService';

interface ChatSimulatorProps {
  agents: Agent[];
  knowledge: KnowledgeItem[];
}

const ChatSimulator: React.FC<ChatSimulatorProps> = ({ agents, knowledge }) => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0]?.id || '');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const selectedAgent = agents.find(a => a.id === selectedAgentId);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedAgent || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await getGeminiResponse(input, selectedAgent, knowledge);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (err: any) {
      setError(err.message || 'Failed to get response');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col md:flex-row gap-6 animate-in fade-in duration-500">
      <div className="w-full md:w-80 flex flex-col gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Select Agent to Test</h3>
          <div className="space-y-2">
            {agents.map((agent) => (
              <button
                key={agent.id}
                onClick={() => {
                  setSelectedAgentId(agent.id);
                  setMessages([]);
                }}
                className={`w-full text-left p-3 rounded-xl transition-all ${
                  selectedAgentId === agent.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="font-bold text-sm truncate">{agent.name}</div>
                <div className={`text-[10px] ${selectedAgentId === agent.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                  {agent.model}
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedAgent && (
          <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-xl shadow-indigo-200 flex-1 overflow-auto">
            <h4 className="font-bold flex items-center gap-2 mb-2">
              <Sparkles size={16} /> Active Persona
            </h4>
            <div className="bg-white/10 p-3 rounded-xl text-xs leading-relaxed italic border border-white/20">
              "{selectedAgent.persona}"
            </div>
            <div className="mt-4 text-[10px] uppercase font-bold text-indigo-200 tracking-wider">
              Connected Knowledge
            </div>
            <div className="mt-1 flex flex-wrap gap-1">
              {knowledge.map(k => (
                <span key={k.id} className="bg-white/10 px-2 py-0.5 rounded-full text-[9px]">
                  {k.title}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col relative overflow-hidden">
        <div className="p-4 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Bot size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{selectedAgent?.name || 'OmniPilot'}</h3>
              <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Online
              </p>
            </div>
          </div>
          <button onClick={() => setMessages([])} className="text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors">
            Clear Chat
          </button>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/30"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-8">
              <div className="bg-slate-100 p-4 rounded-full mb-4">
                <MessageSquare size={32} />
              </div>
              <p className="font-medium">No messages yet.</p>
              <p className="text-sm">Start a conversation to test how "{selectedAgent?.name}" handles customer inquiries.</p>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center shadow-sm ${
                  m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-600'
                }`}>
                  {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none shadow-sm'
                  }`}>
                    {m.content}
                  </div>
                  <p className={`text-[10px] mt-1 font-medium ${m.role === 'user' ? 'text-right text-slate-400' : 'text-left text-slate-400'}`}>
                    {m.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3 items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm animate-pulse">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.4s]"></span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Generating response...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-center">
              <div className="bg-rose-50 text-rose-600 px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 border border-rose-100">
                <AlertCircle size={14} />
                {error}
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message as a customer..." 
            className="flex-1 px-6 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`p-3 rounded-2xl transition-all shadow-lg ${
              !input.trim() || isLoading ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
            }`}
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatSimulator;
