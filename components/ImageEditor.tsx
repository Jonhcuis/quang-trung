import React, { useState } from 'react';
import { editMathImage } from '../services/geminiService';

const ImageEditor: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setResultUrl(null); // Reset result when new image is picked
    }
  };

  const handleGenerate = async () => {
    if (!selectedFile || !prompt.trim()) return;

    setLoading(true);
    setError(null);
    setResultUrl(null);

    try {
      const generatedImageBase64 = await editMathImage(selectedFile, prompt);
      if (generatedImageBase64) {
        setResultUrl(generatedImageBase64);
      } else {
        setError("Không thể tạo hình ảnh. Vui lòng thử lại.");
      }
    } catch (e) {
      setError("Đã xảy ra lỗi trong quá trình xử lý.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4 md:p-8 transition-colors duration-200">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        <div className="mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <span className="text-brand-600 dark:text-brand-400">✨</span> Chỉnh sửa hình ảnh AI
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Tải lên đề bài hoặc hình vẽ và yêu cầu AI chỉnh sửa (Ví dụ: "Thêm đường cao AH", "Khoanh tròn đáp án đúng")</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">1. Tải ảnh lên</label>
                    <div className="relative border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-center cursor-pointer group">
                        <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        {previewUrl ? (
                            <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto rounded-lg shadow-sm" />
                        ) : (
                            <div className="text-gray-400 group-hover:text-brand-500 dark:group-hover:text-brand-400">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 mx-auto mb-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                </svg>
                                <span className="text-sm">Nhấn để chọn ảnh</span>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">2. Nhập yêu cầu chỉnh sửa</label>
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ví dụ: Vẽ thêm đường trung tuyến AM cho tam giác ABC..."
                        className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl p-3 h-24 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                    ></textarea>
                </div>

                <button 
                    onClick={handleGenerate}
                    disabled={!selectedFile || !prompt.trim() || loading}
                    className="w-full bg-gradient-to-r from-brand-600 to-brand-500 text-white py-3 rounded-xl font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:shadow-none transition-all"
                >
                    {loading ? 'Đang xử lý...' : 'Thực hiện'}
                </button>

                {error && (
                    <div className="p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm">
                        {error}
                    </div>
                )}
            </div>

            {/* Output Section */}
            <div className="bg-gray-100 dark:bg-gray-900/50 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] border border-gray-200 dark:border-gray-700">
                 <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-4 self-start">Kết quả</label>
                 {loading ? (
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-600 dark:border-brand-400 mx-auto mb-3"></div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">AI đang vẽ, vui lòng đợi...</p>
                    </div>
                 ) : resultUrl ? (
                    <div className="w-full h-full flex flex-col items-center">
                         <img src={resultUrl} alt="Generated Result" className="max-w-full rounded-lg shadow-md mb-4" />
                         <a href={resultUrl} download="math-edit.png" className="text-brand-600 dark:text-brand-400 text-sm hover:underline">Tải xuống</a>
                    </div>
                 ) : (
                    <div className="text-gray-400 dark:text-gray-500 text-sm text-center">
                        Kết quả sẽ hiện thị ở đây
                    </div>
                 )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;