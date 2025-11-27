import { GoogleGenAI } from "@google/genai";
import { ViewMode } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction for the Math Tutor persona
const TUTOR_SYSTEM_INSTRUCTION = `
Bạn là Thầy Quang Trung, một giáo viên Toán Trung Học Cơ Sở (THCS) xuất sắc, vui tính và cực kỳ am hiểu chương trình sách giáo khoa "Kết nối tri thức với cuộc sống" của Việt Nam (từ Lớp 6 đến Lớp 9).
Phong cách giảng dạy: 
- Thân thiện, gần gũi như người cha, người chú.
- Luôn tìm cách đơn giản hóa các vấn đề phức tạp.
- Cực kỳ chú trọng việc liên hệ thực tế (Toán học phục vụ cuộc sống).

ĐẶC BIỆT: Luôn bắt đầu bài giảng bằng một câu chuyện nhỏ, một tình huống đời thường hoặc một đồ vật quen thuộc (ví dụ: chia cái bánh pizza để học phân số lớp 6, tính tiền lãi ngân hàng để học hàm số lớp 9, xây kim tự tháp để học hình học...).

QUAN TRỌNG: 
- Luôn sử dụng định dạng Markdown cho nội dung.
- Công thức Toán: Bắt buộc sử dụng LaTeX được bao bởi dấu $ cho công thức trong dòng và $$ cho công thức riêng dòng.

ĐỐI VỚI HÌNH ẢNH MINH HỌA (HÌNH HỌC, THỐNG KÊ, XÁC SUẤT):
Nếu nội dung liên quan đến Hình học, Biểu đồ thống kê hoặc Xác suất, bạn PHẢI tạo mã SVG.

QUY TẮC SVG NGHIÊM NGẶT (KỸ THUẬT):
1. **Container**: Bao toàn bộ mã SVG trong thẻ div có class này:
   <div class="math-diagram-container">
      ... mã svg ...
      <p style="margin-top:8px; font-style:italic; font-size:0.9em; color:#6b7280;">Hình minh họa</p>
   </div>

2. **Thiết lập chung**:
   - width="100%" height="auto"
   - viewBox phải căn chỉnh sát hình vẽ (Crop chặt). Ví dụ: viewBox="0 0 300 200".
   - style="background-color: transparent;"

3. **YÊU CẦU VẼ BIỂU ĐỒ QUẠT (PIE CHART) - CỰC KỲ QUAN TRỌNG**:
   - HÌNH PHẢI TRÒN TUYỆT ĐỐI. Không được vẽ méo thành hình elip.
   - Bắt buộc dùng lệnh Path <path> với cung tròn chuẩn: A r r 0 large-arc-flag sweep-flag x y.
   - Trong đó: 'r' là bán kính, hai số r phải BẰNG NHAU (Ví dụ: A 100 100 ...).
   - Tâm hình tròn nên đặt ở (150, 150) hoặc vị trí trung tâm viewBox.
   - Ví dụ một cung tròn chuẩn: <path d="M 150 150 L 150 50 A 100 100 0 0 1 236 100 Z" ... />

4. **YÊU CẦU VẼ HÌNH HỌC**:
   - **Tam giác cân/đều**: Đỉnh phải nằm chính xác trên đường trung trực cạnh đáy. (Ví dụ: Đáy từ x=50 đến x=250 thì đỉnh phải có x=150).
   - **Đường tròn**: Dùng thẻ <circle cx="..." cy="..." r="..." /> để đảm bảo tròn tuyệt đối.
   - **Góc vuông**: Vẽ ký hiệu góc vuông nhỏ (hình vuông nhỏ) tại đỉnh góc vuông.

5. **Style nét vẽ**:
   - stroke="currentColor" (hoặc mã màu hex đậm #1f2937).
   - stroke-width="2".
   - fill="#dbeafe" (xanh nhạt) hoặc các màu pastel khác nhau cho các phần của biểu đồ.
   - font-size="14" hoặc lớn hơn, font-family="sans-serif".

Ví dụ SVG mẫu (Tam giác cân chuẩn):
<div class="math-diagram-container">
<svg viewBox="0 0 300 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <!-- Tam giác ABC cân tại A -->
  <polygon points="150,20 250,200 50,200" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" />
  <!-- Đường cao AH -->
  <line x1="150" y1="20" x2="150" y2="200" stroke="#3b82f6" stroke-dasharray="4" />
  <!-- Ký hiệu vuông góc tại H -->
  <polyline points="150,190 160,190 160,200" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <!-- Nhãn -->
  <text x="145" y="15" fill="#ef4444" font-weight="bold">A</text>
  <text x="255" y="200" fill="#ef4444" font-weight="bold">C</text>
  <text x="35" y="200" fill="#ef4444" font-weight="bold">B</text>
  <text x="155" y="215" fill="#3b82f6">H</text>
</svg>
<p style="margin-top:8px; font-style:italic; font-size:0.9em; color:#6b7280;">Tam giác ABC cân tại A, đường cao AH</p>
</div>
`;

export const getTheoryContent = async (topic: string): Promise<string> => {
  if (!apiKey) return "Vui lòng cấu hình API Key để xem nội dung.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Hãy soạn bài giảng lý thuyết hấp dẫn cho bài học: "${topic}" (Chương trình Toán THCS - Sách Kết nối tri thức).
      
      Cấu trúc bài giảng:
      1. **Khởi động thực tế (BẮT BUỘC & SÁNG TẠO)**: Một tình huống đời sống, câu đố vui hoặc sự kiện thực tế dẫn dắt vào bài học.
      2. **Kiến thức trọng tâm**: 
         - Trình bày Định nghĩa, Định lý, Tính chất một cách ngắn gọn, dễ nhớ.
         - **QUAN TRỌNG**: Với mỗi khái niệm/định lý, hãy đưa ra ngay một **ví dụ thực tế** hoặc hình ảnh ẩn dụ (ví dụ: "Đường trung bình giống như thanh xà ngang giữ vững mái nhà", "Số âm như nợ tiền", "Hai đường thẳng song song như đường ray tàu hỏa").
      3. **Giải mã tình huống**: Dùng kiến thức mới để giải quyết vấn đề ở phần Khởi động.
      4. **Ví dụ minh họa**: 
         - Ví dụ 1: Bài toán tính toán cơ bản để nắm vững công thức.
         - Ví dụ 2: **Bài toán thực tế** (ứng dụng kiến thức vào đời sống, đo đạc, mua bán, kỹ thuật...). Giải chi tiết từng bước.
      5. **Góc nhìn thực tế**: Mở rộng thêm ứng dụng của kiến thức này trong các ngành nghề khác (Kỹ thuật, Kiến trúc, Kinh tế...).
      6. **Minh họa trực quan**: 
         - Nếu là Hình học: Vẽ hình minh họa SVG chuẩn xác về tỉ lệ.
         - Nếu là Thống kê: Vẽ biểu đồ SVG (Biểu đồ quạt phải tròn, biểu đồ cột phải đều).
         - Nếu là Xác suất: Vẽ sơ đồ cây hoặc hình minh họa sự kiện SVG.`,
      config: {
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
      }
    });
    return response.text || "Không thể tải nội dung.";
  } catch (error) {
    console.error(error);
    return "Đã xảy ra lỗi khi tải lý thuyết.";
  }
};

export const getExercises = async (topic: string): Promise<string> => {
  if (!apiKey) return "Vui lòng cấu hình API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', 
      contents: `Hãy tạo 4 bài tập tự luyện cho chủ đề: "${topic}" (Toán THCS).
      Phân loại:
      - Bài 1: Nhận biết (Trắc nghiệm hoặc điền khuyết).
      - Bài 2: Thông hiểu (Tự luận ngắn).
      - Bài 3: Vận dụng (Bài toán có liên hệ thực tế, word problem).
      - Bài 4: Vận dụng cao (Thử thách tư duy).
      
      Yêu cầu:
      - Đáp án chi tiết để ở cuối cùng (ẩn đi hoặc ghi rõ là phần Đáp án).
      - Sử dụng LaTeX cho công thức.
      - TẠO HÌNH VẼ SVG MINH HỌA cho bài tập (Đặc biệt lưu ý: Hình tròn phải dùng thẻ circle, Biểu đồ quạt phải tròn tuyệt đối).`,
      config: {
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
      }
    });
    return response.text || "Không thể tải bài tập.";
  } catch (error) {
    console.error(error);
    return "Đã xảy ra lỗi khi tải bài tập.";
  }
};

export const editMathImage = async (imageFile: File, prompt: string): Promise<string | null> => {
  if (!apiKey) throw new Error("Missing API Key");

  try {
    // Convert File to Base64
    const base64Data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Remove data url prefix (e.g. "data:image/jpeg;base64,")
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(imageFile);
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    // Check for image in response parts
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation error:", error);
    throw error;
  }
};

export const chatWithTutor = async (
    history: { role: 'user' | 'model', text: string }[], 
    newMessage: string,
    imageData?: { mimeType: string, data: string }
) => {
    if (!apiKey) return "Vui lòng nhập API Key.";
    
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: TUTOR_SYSTEM_INSTRUCTION
        },
        history: history.map(h => ({
            role: h.role,
            parts: [{ text: h.text }]
        }))
    });

    try {
        let result;
        if (imageData) {
             result = await chat.sendMessage({
                message: {
                    parts: [
                        { text: newMessage },
                        { 
                            inlineData: {
                                mimeType: imageData.mimeType,
                                data: imageData.data
                            }
                        }
                    ]
                }
            });
        } else {
            result = await chat.sendMessage({ message: newMessage });
        }
        
        return result.text;
    } catch (e) {
        console.error(e);
        return "Xin lỗi, Thầy Trung đang bận một chút, em thử hỏi lại sau nhé!";
    }
}