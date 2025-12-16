import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import CourseGrid from './components/CourseGrid';
import KeyProjects from './components/KeyProjects';
import AdminPanel from './components/AdminPanel';
import AIChat from './components/AIChat';
import { COURSES as INITIAL_COURSES } from './constants';
import { Course } from './types';

function App() {
  const [view, setView] = useState<'calendar' | 'admin'>('calendar');
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAudience, setSelectedAudience] = useState('全部学员');
  const [selectedLocation, setSelectedLocation] = useState('全部地区');
  const [selectedLanguage, setSelectedLanguage] = useState('全部语言');
  const [selectedTag, setSelectedTag] = useState('');

  // Extract Dynamic Filter Options
  const filterOptions = useMemo(() => {
    const audiences = Array.from(new Set(courses.map(c => c.audience))).filter(Boolean);
    const locations = Array.from(new Set(courses.flatMap(c => c.sessions.map(s => s.location)))).filter(Boolean);
    // Simple logic for languages based on existing data convention
    const hasEnglish = courses.some(c => c.sessions.some(s => s.isEnglish));
    const languages = hasEnglish ? ['中文', 'English'] : ['中文'];

    return {
      audiences: ['全部学员', ...audiences],
      locations: ['全部地区', ...locations],
      languages: ['全部语言', ...languages]
    };
  }, [courses]);

  // Filter Logic
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      // 1. Search Term (Title or Category)
      if (searchTerm && !course.title.toLowerCase().includes(searchTerm.toLowerCase()) && !course.category.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // 2. Audience Filter
      if (selectedAudience !== '全部学员' && course.audience !== selectedAudience) {
        return false;
      }

      // 3. Location Filter (Check if ANY session matches the location)
      if (selectedLocation !== '全部地区') {
        const hasLocation = course.sessions.some(s => s.location === selectedLocation);
        if (!hasLocation) return false;
      }

      // 4. Language Filter
      if (selectedLanguage !== '全部语言') {
        const isEnglishFilter = selectedLanguage === 'English';
        const hasLanguageSession = course.sessions.some(s => !!s.isEnglish === isEnglishFilter);
        // Note: If filter is "Chinese", we assume !isEnglish sessions.
        // If filter is "English", we look for isEnglish === true.
        // Simplified:
        if (isEnglishFilter) {
            if (!course.sessions.some(s => s.isEnglish)) return false;
        } else {
             // If filtering for Chinese, show if it has non-English sessions? 
             // Or strict? Let's keep it simple: if 'English' selected, must have English session.
             // If 'Chinese' selected, must have non-English session.
             if (!course.sessions.some(s => !s.isEnglish)) return false;
        }
      }

      // 5. Tag/Category Filter
      if (selectedTag && !course.category.includes(selectedTag)) {
        return false;
      }

      return true;
    });
  }, [courses, searchTerm, selectedAudience, selectedLocation, selectedLanguage, selectedTag]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header currentView={view} onViewChange={setView} />
      
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-8 relative">
        {view === 'calendar' ? (
          <>
            {/* Page Title & Intro */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-800 mb-2">2026培训全景日历</h1>
              <p className="text-sm text-slate-500 max-w-5xl leading-relaxed">
                欢迎查阅2026培训全景日历。日历整合了全年按月排期的公开课，覆盖多种主题和不同角色。你可通过下方总览，或使用右上角筛选功能按角色查看课程，以便提前规划学习计划并预约关注。公司会持续提供学习支持，关注每一位员工的成长。
              </p>
            </div>

            <FilterBar 
              options={filterOptions}
              filters={{
                search: searchTerm,
                audience: selectedAudience,
                location: selectedLocation,
                language: selectedLanguage,
                tag: selectedTag
              }}
              onFilterChange={(key, value) => {
                switch(key) {
                  case 'search': setSearchTerm(value); break;
                  case 'audience': setSelectedAudience(value); break;
                  case 'location': setSelectedLocation(value); break;
                  case 'language': setSelectedLanguage(value); break;
                  case 'tag': setSelectedTag(value === selectedTag ? '' : value); break; // Toggle tag
                }
              }}
            />
            
            <CourseGrid courses={filteredCourses} />
            <KeyProjects />
            
            {/* AI Chat Widget */}
            <AIChat />
          </>
        ) : (
          <AdminPanel courses={courses} setCourses={setCourses} />
        )}

        <footer className="mt-12 mb-8 text-center text-xs text-gray-400">
           <div className="flex justify-center mb-2">
              <span className="w-8 h-8 rounded bg-gray-200 flex items-center justify-center">
                 <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
              </span>
           </div>
           <p>© 2026 Corporate Learning & Development Team. All rights reserved.</p>
           <p className="mt-1">CONFIDENTIAL · INTERNAL USE ONLY</p>
        </footer>
      </main>
    </div>
  );
}

export default App;