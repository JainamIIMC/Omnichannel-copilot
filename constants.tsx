
import React from 'react';
import { LayoutDashboard, Users, BookOpen, MessageSquare, BarChart3, Settings } from 'lucide-react';
import { Agent, KnowledgeItem, TicketMetric } from './types';

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'agents', label: 'AI Agents', icon: <Users size={20} /> },
  { id: 'knowledge', label: 'Knowledge Base', icon: <BookOpen size={20} /> },
  { id: 'simulator', label: 'Copilot Chat', icon: <MessageSquare size={20} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
];

export const INITIAL_AGENTS: Agent[] = [
  {
    id: '1',
    name: 'Order Support Pro',
    description: 'Specialized in handling returns, tracking, and cancellations.',
    persona: 'You are an expert e-commerce order specialist. You are professional, helpful, and concise.',
    model: 'gemini-3-flash-preview',
    status: 'active',
    createdAt: '2023-11-01'
  },
  {
    id: '2',
    name: 'Tech Troubleshooter',
    description: 'Assists with electronic product setup and firmware issues.',
    persona: 'You are a patient technical support engineer. You explain complex things simply.',
    model: 'gemini-3-pro-preview',
    status: 'active',
    createdAt: '2023-11-15'
  }
];

export const INITIAL_KNOWLEDGE: KnowledgeItem[] = [
  {
    id: 'k1',
    title: 'Return Policy 2024',
    content: 'Customers can return items within 30 days of purchase. Refunds take 5-7 business days.',
    category: 'Policies',
    lastUpdated: '2023-12-20'
  },
  {
    id: 'k2',
    title: 'SmartWatch Pro Setup',
    content: 'To sync the SmartWatch Pro, press the crown for 5 seconds and open the OmniApp on your phone.',
    category: 'Guides',
    lastUpdated: '2024-01-05'
  }
];

export const MOCK_METRICS: TicketMetric[] = [
  { date: 'Mon', tickets: 45, resolved: 42, avgResponse: 12 },
  { date: 'Tue', tickets: 52, resolved: 48, avgResponse: 14 },
  { date: 'Wed', tickets: 38, resolved: 38, avgResponse: 9 },
  { date: 'Thu', tickets: 65, resolved: 60, avgResponse: 18 },
  { date: 'Fri', tickets: 48, resolved: 45, avgResponse: 11 },
  { date: 'Sat', tickets: 24, resolved: 24, avgResponse: 5 },
  { date: 'Sun', tickets: 18, resolved: 18, avgResponse: 4 },
];
