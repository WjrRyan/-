import { ReactNode } from 'react';

export interface Session {
  month: number; // 1-12
  duration: string;
  location: string;
  type: 'offline' | 'online';
  isEnglish?: boolean;
  link?: string;
}

export interface Course {
  id: string;
  category: string;
  title: string;
  audience: string;
  audienceType: 'all' | 'senior' | 'junior' | 'manager'; 
  iconType: 'users' | 'puzzle' | 'briefcase' | 'globe' | 'zap' | 'chart' | 'message';
  sessions: Session[];
}

export interface DevelopmentProgram {
  id: string;
  badge: string;
  badgeColor: string;
  title: string; // implied by context or added if needed
  description: string;
  linkText: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}