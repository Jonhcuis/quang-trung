import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { ViewMode, Lesson } from '../types';
import { getTheoryContent, getExercises } from '../services/geminiService';

interface ContentAreaProps {
  mode: ViewMode;
  lesson: Lesson | null;
  chapterTitle: string | null;
}

const ContentArea: React.FC<ContentAreaProps> = ({ mode, lesson, chapterTitle }) => {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!lesson) return;
      
      setLoading(true);
      setContent("");
      
      try {
        let result = "";
        if (mode === ViewMode.THEORY) {
          result = await getTheoryContent(`${chapterTitle} - ${lesson.title}`);
        } else if (mode === ViewMode.EXERCISE) {
          result = await getExercises(`${chapterTitle} - ${lesson.title}`);
        }
        setContent(result);
      } catch (error) {
        setContent("Có lỗi xảy ra, vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [mode, lesson, chapterTitle]);

  if (!lesson) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 p-8 text-center bg-white dark:bg-gray-900">
        <div className="text-6xl mb-4">📚</div>
        <h2 className="text-xl font-medium text-gray-600 dark:text-gray-300">Chào mừng em đến với lớp học Toán Thầy Trung</h2>
        <p className="mt-2">Hãy chọn một bài học từ danh sách bên trái để bắt đầu.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-900 p-4 md:p-8 transition-colors duration-200">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
          <span className="text-sm font-medium text-brand-600 dark:text-brand-400 uppercase tracking-wide">{chapterTitle}</span>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{lesson.title}</h1>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
            <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded mt-6"></div>
          </div>
        ) : (
          <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:text-brand-800 dark:prose-headings:text-brand-300 prose-a:text-brand-600 dark:prose-a:text-brand-400 hover:prose-a:text-brand-500 font-sans leading-relaxed text-gray-700 dark:text-gray-300">
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex, rehypeRaw]}
            >
              {content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentArea;