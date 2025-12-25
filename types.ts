
export interface Agent {
  id: string;
  name: string;
  description: string;
  persona: string;
  model: string;
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  category: string;
  lastUpdated: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export type ViewType = 'dashboard' | 'agents' | 'knowledge' | 'simulator' | 'analytics';

export interface TicketMetric {
  date: string;
  tickets: number;
  resolved: number;
  avgResponse: number;
}
