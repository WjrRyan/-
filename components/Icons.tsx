import React from 'react';
import { Users, Puzzle, Briefcase, Globe, Zap, BarChart, MessageSquare } from 'lucide-react';

export const IconMapper = ({ type, className }: { type: string; className?: string }) => {
  const props = { className: className || "w-4 h-4" };
  switch (type) {
    case 'users': return <Users {...props} />;
    case 'puzzle': return <Puzzle {...props} />;
    case 'briefcase': return <Briefcase {...props} />;
    case 'globe': return <Globe {...props} />;
    case 'zap': return <Zap {...props} />;
    case 'chart': return <BarChart {...props} />;
    case 'message': return <MessageSquare {...props} />;
    default: return <Puzzle {...props} />;
  }
};