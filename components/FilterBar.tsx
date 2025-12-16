import React from 'react';
import { ChevronDown, Search } from 'lucide-react';

interface FilterBarProps {
  options: {
    audiences: string[];
    locations: string[];
    languages: string[];
  };
  filters: {
    search: string;
    audience: string;
    location: string;
    language: string;
    tag: string;
  };
  onFilterChange: (key: string, value: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ options, filters, onFilterChange }) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-6">
      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        {/* Search Input */}
        <div className="flex items-center border border-gray-300 rounded px-3 py-2 lg:w-1/4 bg-white hover:border-blue-400 transition-colors focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
          <span className="text-sm text-gray-500 mr-3 whitespace-nowrap">筛选：</span>
          <input 
            type="text" 
            placeholder="搜索课程名称或分类" 
            className="w-full text-sm outline-none text-gray-700 placeholder-gray-400"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
          {filters.search && (
            <button onClick={() => onFilterChange('search', '')} className="text-gray-400 hover:text-gray-600">
              <span className="sr-only">Clear</span>
              ×
            </button>
          )}
        </div>

        {/* Dropdowns */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Audience Select */}
          <div className="relative">
            <select 
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 appearance-none bg-white hover:border-blue-400 focus:outline-none focus:border-blue-500 cursor-pointer pr-8"
              value={filters.audience}
              onChange={(e) => onFilterChange('audience', e.target.value)}
            >
              {options.audiences.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Location Select */}
          <div className="relative">
             <select 
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 appearance-none bg-white hover:border-blue-400 focus:outline-none focus:border-blue-500 cursor-pointer pr-8"
              value={filters.location}
              onChange={(e) => onFilterChange('location', e.target.value)}
            >
              {options.locations.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Language Select */}
          <div className="relative">
            <select 
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 appearance-none bg-white hover:border-blue-400 focus:outline-none focus:border-blue-500 cursor-pointer pr-8"
              value={filters.language}
              onChange={(e) => onFilterChange('language', e.target.value)}
            >
              {options.languages.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-gray-900 font-medium mr-2">推荐：</span>
        {['协作与沟通', '问题解决与高效执行', '跨文化管理', '多样化激励', '管理实战分享', '项目管理'].map((tag) => (
          <button 
            key={tag}
            onClick={() => onFilterChange('tag', tag)}
            className={`px-3 py-1 rounded-full text-xs transition-colors border ${
              filters.tag === tag 
                ? 'bg-blue-100 text-blue-700 border-blue-200 font-semibold' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-gray-200'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;