import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { chatWithTutor } from '../services/geminiService';
import { ChatMessage } from '../types';

const CopyButton: React.FC<{ text: string, className?: string }> = ({ text, className }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button 
      onClick={handleCopy} 
      className={`p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 ${className}`}
      title="Sao chép nội dung"
    >
      {copied ? (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-green-500">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5" />
        </svg>
      )}
    </button>
  );
};

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Chào em! Thầy Trung đây. Em có thắc mắc gì về bài học hôm nay không? Nếu có bài tập khó, em có thể chụp ảnh gửi lên đây nhé!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ file: File, preview: string } | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedImage, loading]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage({
          file: file,
          preview: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
    // Reset inputs to allow selecting the same file again if needed
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const clearSelectedImage = () => {
    setSelectedImage(null);
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || loading) return;

    const currentImage = selectedImage; // Capture current state
    
    // Convert text input or use default text if only image is sent
    const messageText = input.trim() || (currentImage ? "Thầy giúp em giải bài này với ạ!" : "");

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
      image: currentImage?.preview
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    clearSelectedImage();
    
    // Reset height
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
    }
    setLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      
      let imageData = undefined;
      if (currentImage) {
         // Process base64 for API (remove prefix)
         const base64Data = currentImage.preview.split(',')[1];
         imageData = {
            mimeType: currentImage.file.type,
            data: base64Data
         };
      }

      const response = await chatWithTutor(history, messageText, imageData);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response || "Thầy đang suy nghĩ, chờ chút nhé..."
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-2 md:p-6 scroll-smooth">
        <div className="max-w-6xl mx-auto space-y-6">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`
                  relative max-w-[95%] md:max-w-[85%] rounded-2xl px-4 py-3 md:px-6 md:py-4 shadow-sm overflow-hidden 
                  ${msg.role === 'user' 
                    ? 'bg-brand-600 text-white rounded-br-none' 
                    : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-bl-none'
                  }
                `}
              >
                {msg.role === 'model' && (
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">👨‍🏫</span>
                      <span className="text-xs md:text-sm text-brand-600 dark:text-brand-400 font-bold uppercase tracking-wider">Thầy Trung</span>
                    </div>
                    <CopyButton text={msg.text} />
                  </div>
                )}
                
                {/* Render User Uploaded Image */}
                {msg.image && (
                  <div className="mb-3">
                      <img 
                          src={msg.image} 
                          alt="Uploaded content" 
                          className="max-h-80 rounded-lg border border-white/20 mx-auto md:mx-0 object-contain"
                      />
                  </div>
                )}

                <div className={`
                  text-sm md:text-base leading-relaxed prose prose-sm md:prose-base max-w-none 
                  ${msg.role === 'user' ? 'text-white prose-headings:text-white prose-p:text-white prose-strong:text-white' : 'text-gray-800 dark:text-gray-100'} 
                  dark:prose-invert
                  break-words
                `}>
                  <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex, rehypeRaw]}
                    components={{
                      // Custom renderer to ensure tables and code blocks don't break layout
                      table: ({node, ...props}) => <div className="overflow-x-auto my-4"><table {...props} className="min-w-full divide-y divide-gray-200 dark:divide-gray-700" /></div>,
                      pre: ({node, ...props}) => <div className="overflow-x-auto bg-gray-900 rounded-lg p-2 my-2"><pre {...props} /></div>,
                      img: ({node, ...props}) => <img {...props} className="mx-auto rounded-lg max-w-full h-auto" style={{maxHeight: '400px'}} />,
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex justify-start w-full">
              <div className="bg-white dark:bg-gray-800 px-5 py-4 rounded-2xl rounded-bl-none border border-gray-100 dark:border-gray-700 flex gap-2 items-center shadow-sm">
                  <span className="w-2.5 h-2.5 bg-brand-400 rounded-full animate-bounce"></span>
                  <span className="w-2.5 h-2.5 bg-brand-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-2.5 h-2.5 bg-brand-400 rounded-full animate-bounce delay-150"></span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">Thầy đang soạn bài...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      {/* Input Area */}
      <div className="shrink-0 p-3 md:p-5 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10 transition-colors duration-200">
        <div className="max-w-6xl mx-auto">
          {/* Image Preview Area */}
          {selectedImage && (
              <div className="flex items-center gap-3 mb-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 w-fit animate-fade-in-up">
                  <img src={selectedImage.preview} alt="Preview" className="h-20 w-20 object-cover rounded-md border border-gray-300 dark:border-gray-500" />
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 dark:text-gray-300 truncate max-w-[150px]">{selectedImage.file.name}</span>
                    <button 
                        onClick={clearSelectedImage}
                        className="text-red-500 hover:text-red-600 text-sm font-medium mt-1 text-left"
                    >
                        Xóa ảnh
                    </button>
                  </div>
              </div>
          )}

          <div className="flex gap-2 items-end">
            {/* File Upload Buttons Group */}
            <div className="flex gap-1 mb-[1px]">
              {/* Hidden Inputs */}
              <input 
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  className="hidden"
              />
              <input 
                  type="file"
                  accept="image/*"
                  capture="environment" // Triggers camera directly on mobile
                  ref={cameraInputRef}
                  onChange={handleFileSelect}
                  className="hidden"
              />

              {/* Gallery Button */}
              <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 p-2 md:p-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0 border border-transparent hover:border-gray-300 dark:hover:border-gray-500"
                  title="Chọn từ thư viện"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
              </button>

              {/* Camera Button */}
              <button
                  onClick={() => cameraInputRef.current?.click()}
                  className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 p-2 md:p-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0 border border-transparent hover:border-gray-300 dark:hover:border-gray-500"
                  title="Chụp ảnh trực tiếp"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                  </svg>
              </button>
            </div>

            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Nhập câu hỏi..."
                rows={1}
                className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl px-4 py-3 md:py-4 pr-12 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all resize-none max-h-[150px] shadow-inner"
                style={{ minHeight: '56px' }}
              />
            </div>
            
            <button
              onClick={handleSend}
              disabled={loading || (!input.trim() && !selectedImage)}
              className="bg-brand-600 text-white p-3 md:p-4 rounded-xl hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all w-12 h-12 md:w-14 md:h-14 flex items-center justify-center shrink-0 mb-[1px] shadow-md hover:shadow-lg active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </div>
          <p className="hidden md:block text-xs text-gray-400 dark:text-gray-500 mt-2 text-center">
            Mẹo: Nhấn Shift + Enter để xuống dòng
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChat;