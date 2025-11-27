
import React, { useState } from 'react';
import { CURRICULUM } from '../constants';
import { Lesson, Subject } from '../types';

interface SidebarProps {
  onSelectLesson: (lesson: Lesson, chapterTitle: string) => void;
  selectedLessonId: string | null;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onSelectLesson, selectedLessonId, isOpen, toggleSidebar }) => {
  const [expandedGrade, setExpandedGrade] = useState<number | null>(8); // Default to Grade 8
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(null);

  const grades = [6, 7, 8, 9];

  const toggleGrade = (grade: number) => {
    setExpandedGrade(expandedGrade === grade ? null : grade);
    setExpandedChapterId(null);
  };

  const toggleChapter = (chapterId: string) => {
    setExpandedChapterId(expandedChapterId === chapterId ? null : chapterId);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleSidebar}
      />
      
      <aside className={`fixed top-0 left-0 bottom-0 z-30 w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 lg:translate-x-0 lg:static ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        
        {/* Header */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between shrink-0">
          <h1 className="text-lg font-bold text-brand-700 dark:text-brand-400 flex items-center gap-2">
            <span className="text-2xl">📐</span> 
            <div className="flex flex-col">
              <span>Toán Thầy Trung</span>
              <span className="text-xs font-normal text-gray-500 dark:text-gray-400">THCS (Lớp 6-9)</span>
            </div>
          </h1>
          <button onClick={toggleSidebar} className="lg:hidden text-gray-500 dark:text-gray-400">
             ✕
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {grades.map((grade) => {
            const gradeChapters = CURRICULUM.filter(c => c.grade === grade);
            const isActiveGrade = expandedGrade === grade;

            return (
              <div key={grade} className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                <button 
                  onClick={() => toggleGrade(grade)}
                  className={`flex items-center justify-between w-full p-3 font-bold text-left transition-colors ${
                    isActiveGrade 
                      ? 'bg-brand-100 dark:bg-brand-900/50 text-brand-800 dark:text-brand-300' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="bg-brand-500 text-white text-xs px-1.5 py-0.5 rounded">K{grade}</span>
                    Lớp {grade}
                  </span>
                  <span className={`transform transition-transform ${isActiveGrade ? 'rotate-180' : ''}`}>▼</span>
                </button>
                
                {isActiveGrade && (
                  <div className="bg-white dark:bg-gray-800 p-2 space-y-3">
                    {/* Render Algebra/Geometry Groups logic here or just list chapters? 
                        Grouping by Subject makes it cleaner */}
                    {[Subject.ALGEBRA, Subject.GEOMETRY, Subject.STATISTICS].map(subject => {
                       const subjectChapters = gradeChapters.filter(c => c.subject === subject);
                       if (subjectChapters.length === 0) return null;

                       return (
                         <div key={subject} className="mb-2 last:mb-0">
                           <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 px-2 mt-2 border-b border-gray-100 dark:border-gray-700 pb-1">
                             {subject}
                           </h4>
                           <div className="space-y-1">
                             {subjectChapters.map(chapter => (
                               <div key={chapter.id}>
                                 <button
                                   onClick={() => toggleChapter(chapter.id)}
                                   className={`w-full text-left px-2 py-1.5 text-sm font-semibold rounded hover:bg-gray-100 dark:hover:bg-gray-700 flex items-start gap-2 ${expandedChapterId === chapter.id ? 'text-brand-600 dark:text-brand-400' : 'text-gray-700 dark:text-gray-300'}`}
                                 >
                                    <span className="mt-0.5 text-[10px]">{expandedChapterId === chapter.id ? '📂' : '📁'}</span>
                                    <span className="line-clamp-2">{chapter.title}</span>
                                 </button>
                                 
                                 {expandedChapterId === chapter.id && (
                                   <div className="ml-3 pl-3 border-l border-gray-200 dark:border-gray-600 mt-1 space-y-1">
                                      {chapter.lessons.map(lesson => (
                                        <button
                                          key={lesson.id}
                                          onClick={() => {
                                            onSelectLesson(lesson, `${chapter.title} (Toán ${grade})`);
                                            if (window.innerWidth < 1024) toggleSidebar();
                                          }}
                                          className={`w-full text-left px-2 py-1.5 rounded text-sm transition-all flex items-start gap-2 ${
                                            selectedLessonId === lesson.id 
                                              ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 font-medium' 
                                              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                                          }`}
                                        >
                                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-current shrink-0 opacity-50"></span>
                                          <span className="line-clamp-2">{lesson.title}</span>
                                        </button>
                                      ))}
                                   </div>
                                 )}
                               </div>
                             ))}
                           </div>
                         </div>
                       )
                    })}
                  </div>
                )}
              </div>
            );
          })}

        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 text-center shrink-0 space-y-2 bg-gray-50 dark:bg-gray-900/30">
          <p className="font-semibold text-brand-700 dark:text-brand-400">Liên hệ Thầy Trung</p>
          <div className="flex flex-col gap-1.5 items-center">
             <a href="tel:0973043069" className="hover:text-brand-600 dark:hover:text-brand-300 transition-colors flex items-center justify-center gap-1.5">
                <span className="text-base">📞</span> 0973.043.069
             </a>
             <a href="mailto:Qtrungc2@gmail.com" className="hover:text-brand-600 dark:hover:text-brand-300 transition-colors flex items-center justify-center gap-1.5">
                <span className="text-base">📧</span> Qtrungc2@gmail.com
             </a>
             <a href="https://www.facebook.com/share/17qWEn4kqK/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 dark:hover:text-brand-300 transition-colors flex items-center justify-center gap-1.5">
                <span className="text-base">🌐</span> Facebook
             </a>
          </div>
          <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600 text-[10px] text-gray-400">
            © 2024 Học Toán Thầy Trung<br/>Kết nối tri thức với cuộc sống
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
