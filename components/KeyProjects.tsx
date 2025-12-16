import React from 'react';
import { PROGRAMS } from '../constants';
import { ArrowRight } from 'lucide-react';

const KeyProjects: React.FC = () => {
  return (
    <div className="mb-12">
      <div className="flex items-center space-x-2 mb-6">
        <div className="h-5 w-1 bg-blue-600 rounded-full"></div>
        <h2 className="text-base font-bold text-gray-800">关键培养项目</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {PROGRAMS.map((program) => (
          <div 
            key={program.id} 
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full group"
          >
            {/* Top Border Indicator */}
            <div className={`h-1.5 w-full ${program.badgeColor}`}></div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold ${program.badgeColor}`}>
                  {program.badge}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-1">
                {program.description}
              </p>

              <a 
                href="#" 
                className="flex items-center text-sm text-blue-500 font-medium group-hover:text-blue-600 transition-colors mt-auto"
              >
                {program.linkText}
                <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyProjects;