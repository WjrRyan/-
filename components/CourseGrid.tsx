import React from 'react';
import { MONTHS } from '../constants';
import { Course } from '../types';
import { IconMapper } from './Icons';
import { ChevronDown, Inbox, Link as LinkIcon } from 'lucide-react';

interface CourseGridProps {
  courses: Course[];
}

const getAudienceColor = (type: string) => {
  switch (type) {
    case 'all': return 'bg-blue-50 text-blue-600 border-blue-100';
    case 'senior': return 'bg-orange-50 text-orange-600 border-orange-100';
    case 'manager': return 'bg-green-50 text-green-600 border-green-100';
    default: return 'bg-gray-50 text-gray-600 border-gray-100';
  }
};

const CourseGrid: React.FC<CourseGridProps> = ({ courses }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
      {/* Table Header Controls */}
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white sticky left-0 z-10">
        <div className="flex items-center space-x-2">
          <div className="h-5 w-1 bg-blue-600 rounded-full"></div>
          <h2 className="text-base font-bold text-gray-800">集团公开课程 <span className="text-gray-400 font-normal text-sm ml-2">({courses.length})</span></h2>
        </div>
        <div className="flex items-center space-x-4 text-xs">
          <span className="text-gray-500">说明 :</span>
          <div className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span className="text-gray-600">线下</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            <span className="text-gray-600">线上</span>
          </div>
        </div>
      </div>

      {/* Grid Container */}
      <div className="overflow-x-auto pb-2 scrollbar-hide">
        <div className="min-w-[1200px]">
          {/* Header Row */}
          <div className="grid grid-cols-[300px_repeat(12,1fr)] bg-blue-600 text-white text-sm font-medium">
            <div className="p-3 pl-6 text-left">课程名称</div>
            {MONTHS.map((month, idx) => (
              <div 
                key={month} 
                className={`p-3 text-center border-l border-blue-500 ${idx % 2 !== 0 ? 'bg-blue-600' : ''}`}
              >
                {month}
              </div>
            ))}
          </div>

          {/* Empty State */}
          {courses.length === 0 && (
            <div className="p-12 text-center text-gray-400 bg-gray-50">
              <div className="flex justify-center mb-2">
                <Inbox className="w-10 h-10 text-gray-300" />
              </div>
              <p>没有找到符合条件的课程</p>
            </div>
          )}

          {/* Data Rows */}
          {courses.map((course, idx) => (
            <div 
              key={course.id} 
              className={`grid grid-cols-[300px_repeat(12,1fr)] border-b border-gray-100 hover:bg-gray-50 transition-colors group ${
                idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'
              }`}
            >
              {/* Course Info Column */}
              <div className="p-3 pl-6 flex items-start space-x-3 border-r border-gray-100">
                <div className={`mt-1 p-1.5 rounded-full ${
                   course.iconType === 'users' ? 'bg-blue-100 text-blue-600' : 
                   course.iconType === 'puzzle' ? 'bg-purple-100 text-purple-600' :
                   course.iconType === 'briefcase' ? 'bg-indigo-100 text-indigo-600' :
                   course.iconType === 'globe' ? 'bg-cyan-100 text-cyan-600' :
                   'bg-gray-100 text-gray-600'
                }`}>
                  <IconMapper type={course.iconType} className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-gray-500 mb-0.5">{course.category}</div>
                  <div className="text-sm font-bold text-gray-800 mb-1 leading-tight truncate" title={course.title}>
                    {course.title}
                  </div>
                  <span className={`inline-block px-1.5 py-0.5 text-[10px] rounded border ${getAudienceColor(course.audienceType)}`}>
                    {course.audience}
                  </span>
                </div>
              </div>

              {/* Month Columns */}
              {Array.from({ length: 12 }).map((_, monthIdx) => {
                const session = course.sessions.find(s => s.month === monthIdx + 1);
                return (
                  <div key={monthIdx} className="border-r border-gray-100 p-1 flex items-center justify-center h-full relative">
                    {session && (
                      <>
                        {session.link ? (
                          <a 
                            href={session.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`点击跳转: ${session.link}`}
                            className={`block w-full mx-1 py-1.5 px-2 rounded-sm border-l-4 text-left shadow-sm hover:shadow-md transition-shadow cursor-pointer group/card ${
                              session.type === 'offline' 
                                ? 'bg-blue-50 border-blue-500 hover:bg-blue-100' 
                                : 'bg-green-50 border-green-500 hover:bg-green-100'
                            }`}
                          >
                             <div className="text-xs font-bold text-gray-800 flex items-center justify-between">
                              <span>{session.duration}</span>
                              <LinkIcon className="w-3 h-3 text-gray-400 group-hover/card:text-blue-600" />
                            </div>
                            {session.location && (
                              <div className="text-[10px] text-gray-500">{session.location}</div>
                            )}
                          </a>
                        ) : (
                          <div className={`w-full mx-1 py-1.5 px-2 rounded-sm border-l-4 text-left shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
                            session.type === 'offline' 
                              ? 'bg-blue-50 border-blue-500 hover:bg-blue-100' 
                              : 'bg-green-50 border-green-500 hover:bg-green-100'
                          }`}>
                            <div className="text-xs font-bold text-gray-800 flex items-center gap-1">
                              {session.duration}
                            </div>
                            {session.location && (
                              <div className="text-[10px] text-gray-500">{session.location}</div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseGrid;