
export enum Subject {
  ALGEBRA = 'Số và Đại số',
  GEOMETRY = 'Hình học và Đo lường',
  STATISTICS = 'Thống kê và Xác suất'
}

export interface Lesson {
  id: string;
  title: string;
}

export interface Chapter {
  id: string;
  title: string;
  subject: Subject;
  grade: 6 | 7 | 8 | 9; // Added grade property
  lessons: Lesson[];
}

export interface Exercise {
  question: string;
  options?: string[];
  hint?: string;
}

export enum ViewMode {
  THEORY = 'THEORY',
  EXERCISE = 'EXERCISE',
  AI_TUTOR = 'AI_TUTOR',
  IMAGE_EDITOR = 'IMAGE_EDITOR'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string; // Base64 or URL string for the uploaded image
  isLoading?: boolean;
}