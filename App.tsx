import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
import AIChat from './components/AIChat';
import ImageEditor from './components/ImageEditor';
import SettingsModal from './components/SettingsModal';
import { ViewMode, Lesson } from './types';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.THEORY);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedChapterTitle, setSelectedChapterTitle] = useState<string | null>(null);
  
  // Settings State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [fontSize, setFontSize] = useState<number>(16);

  // Apply Theme and Font Size
  useEffect(() => {
    // Apply Font Size to Root
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  const handleSelectLesson = (lesson: Lesson, chapterTitle: string) => {
    setSelectedLesson(lesson);
    setSelectedChapterTitle(chapterTitle);
    if (viewMode === ViewMode.AI_TUTOR || viewMode === ViewMode.IMAGE_EDITOR) {
      // Keep current mode
    } else {
      setViewMode(ViewMode.THEORY);
    }
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className={`${theme} h-screen w-full transition-colors duration-200`}>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 font-sans text-base transition-colors duration-200">
        <Sidebar 
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          onSelectLesson={handleSelectLesson}
          selectedLessonId={selectedLesson?.id || null}
        />

        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          {/* Top Navigation Bar */}
          <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 h-16 flex items-center px-4 justify-between shrink-0 z-10 transition-colors duration-200">
            <div className="flex items-center gap-3 shrink-0">
              <button onClick={toggleSidebar} className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </button>
              <div className="hidden sm:block font-bold text-gray-800 dark:text-gray-100 truncate max-w-[200px]">
                 {selectedLesson ? selectedLesson.title : "Trang chủ"}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-1 justify-end min-w-0">
              {/* Navigation Tabs - Enabled for all screens with scroll */}
              <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-lg overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                 <button 
                    onClick={() => setViewMode(ViewMode.THEORY)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${viewMode === ViewMode.THEORY ? 'bg-white dark:bg-gray-600 text-brand-700 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                 >
                    Lý thuyết
                 </button>
                 <button 
                    onClick={() => setViewMode(ViewMode.EXERCISE)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${viewMode === ViewMode.EXERCISE ? 'bg-white dark:bg-gray-600 text-brand-700 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                 >
                    Bài tập
                 </button>
                 <button 
                    onClick={() => setViewMode(ViewMode.AI_TUTOR)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-1 whitespace-nowrap ${viewMode === ViewMode.AI_TUTOR ? 'bg-white dark:bg-gray-600 text-brand-700 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                 >
                    <span>💬</span> Hỏi Thầy Quang Trung
                 </button>
                 <button 
                    onClick={() => setViewMode(ViewMode.IMAGE_EDITOR)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-1 whitespace-nowrap ${viewMode === ViewMode.IMAGE_EDITOR ? 'bg-white dark:bg-gray-600 text-brand-700 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                 >
                    <span>✨</span> Ảnh AI
                 </button>
              </div>

              <button 
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 rounded-full transition-colors shrink-0"
                title="Cài đặt giao diện"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" />
                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </header>

          {/* Main Content Render */}
          <main className="flex-1 overflow-hidden flex flex-col relative bg-white dark:bg-gray-900 transition-colors duration-200">
            {viewMode === ViewMode.AI_TUTOR ? (
              <AIChat />
            ) : viewMode === ViewMode.IMAGE_EDITOR ? (
              <ImageEditor />
            ) : (
              <ContentArea 
                mode={viewMode}
                lesson={selectedLesson}
                chapterTitle={selectedChapterTitle}
              />
            )}
          </main>
        </div>

        <SettingsModal 
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          theme={theme}
          setTheme={setTheme}
          fontSize={fontSize}
          setFontSize={setFontSize}
        />
      </div>
    </div>
  );
};

export default App;