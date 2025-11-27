
import { Chapter, Subject } from './types';

export const CURRICULUM: Chapter[] = [
  // ================= LỚP 6 =================
  {
    id: 'c6.1',
    title: 'Chương I: Tập hợp các số tự nhiên',
    subject: Subject.ALGEBRA,
    grade: 6,
    lessons: [
      { id: 'l6.1.1', title: 'Tập hợp' },
      { id: 'l6.1.2', title: 'Cách ghi số tự nhiên' },
      { id: 'l6.1.3', title: 'Thứ tự trong tập hợp các số tự nhiên' },
      { id: 'l6.1.4', title: 'Phép cộng và phép trừ số tự nhiên' },
      { id: 'l6.1.5', title: 'Phép nhân và phép chia số tự nhiên' },
      { id: 'l6.1.6', title: 'Lũy thừa với số mũ tự nhiên' },
    ]
  },
  {
    id: 'c6.2',
    title: 'Chương II: Tính chia hết trong tập hợp các số tự nhiên',
    subject: Subject.ALGEBRA,
    grade: 6,
    lessons: [
      { id: 'l6.2.1', title: 'Quan hệ chia hết và tính chất' },
      { id: 'l6.2.2', title: 'Dấu hiệu chia hết cho 2, cho 5' },
      { id: 'l6.2.3', title: 'Dấu hiệu chia hết cho 3, cho 9' },
      { id: 'l6.2.4', title: 'Số nguyên tố' },
      { id: 'l6.2.5', title: 'Ước chung và Ước chung lớn nhất' },
      { id: 'l6.2.6', title: 'Bội chung và Bội chung nhỏ nhất' },
    ]
  },
  {
    id: 'c6.3',
    title: 'Chương III: Số nguyên',
    subject: Subject.ALGEBRA,
    grade: 6,
    lessons: [
      { id: 'l6.3.1', title: 'Tập hợp các số nguyên' },
      { id: 'l6.3.2', title: 'Phép cộng và phép trừ số nguyên' },
      { id: 'l6.3.3', title: 'Quy tắc dấu ngoặc' },
      { id: 'l6.3.4', title: 'Phép nhân số nguyên' },
      { id: 'l6.3.5', title: 'Phép chia hết. Ước và bội của một số nguyên' },
    ]
  },
  {
    id: 'c6.4',
    title: 'Chương IV: Hình học trực quan',
    subject: Subject.GEOMETRY,
    grade: 6,
    lessons: [
      { id: 'l6.4.1', title: 'Tam giác đều, Hình vuông, Lục giác đều' },
      { id: 'l6.4.2', title: 'Hình chữ nhật, Hình thoi, Hình bình hành, Hình thang cân' },
      { id: 'l6.4.3', title: 'Chu vi và diện tích của một số hình' },
    ]
  },
  {
    id: 'c6.5',
    title: 'Chương VIII: Những hình học cơ bản',
    subject: Subject.GEOMETRY,
    grade: 6,
    lessons: [
      { id: 'l6.5.1', title: 'Điểm và đường thẳng' },
      { id: 'l6.5.2', title: 'Điểm nằm giữa hai điểm. Tia' },
      { id: 'l6.5.3', title: 'Đoạn thẳng. Độ dài đoạn thẳng' },
      { id: 'l6.5.4', title: 'Trung điểm của đoạn thẳng' },
      { id: 'l6.5.5', title: 'Góc' },
      { id: 'l6.5.6', title: 'Số đo góc. Các góc đặc biệt' },
    ]
  },
  {
    id: 'c6.9',
    title: 'Chương IX: Dữ liệu và xác suất thực nghiệm',
    subject: Subject.STATISTICS,
    grade: 6,
    lessons: [
      { id: 'l6.9.1', title: 'Dữ liệu và thu thập dữ liệu' },
      { id: 'l6.9.2', title: 'Bảng thống kê và biểu đồ tranh' },
      { id: 'l6.9.3', title: 'Biểu đồ cột' },
      { id: 'l6.9.4', title: 'Biểu đồ cột kép' },
      { id: 'l6.9.5', title: 'Kết quả có thể và sự kiện trong trò chơi, thí nghiệm' },
      { id: 'l6.9.6', title: 'Xác suất thực nghiệm' },
    ]
  },

  // ================= LỚP 7 =================
  {
    id: 'c7.1',
    title: 'Chương I: Số hữu tỉ',
    subject: Subject.ALGEBRA,
    grade: 7,
    lessons: [
      { id: 'l7.1.1', title: 'Tập hợp các số hữu tỉ' },
      { id: 'l7.1.2', title: 'Cộng, trừ, nhân, chia số hữu tỉ' },
      { id: 'l7.1.3', title: 'Lũy thừa với số mũ tự nhiên của một số hữu tỉ' },
      { id: 'l7.1.4', title: 'Thứ tự thực hiện phép tính. Quy tắc chuyển vế' },
    ]
  },
  {
    id: 'c7.2',
    title: 'Chương II: Số thực',
    subject: Subject.ALGEBRA,
    grade: 7,
    lessons: [
      { id: 'l7.2.1', title: 'Số vô tỉ. Căn bậc hai số học' },
      { id: 'l7.2.2', title: 'Số thực' },
      { id: 'l7.2.3', title: 'Làm tròn số và ước lượng kết quả' },
    ]
  },
  {
    id: 'c7.3',
    title: 'Chương III: Góc và đường thẳng song song',
    subject: Subject.GEOMETRY,
    grade: 7,
    lessons: [
      { id: 'l7.3.1', title: 'Góc ở vị trí đặc biệt. Tia phân giác của một góc' },
      { id: 'l7.3.2', title: 'Hai đường thẳng song song' },
      { id: 'l7.3.3', title: 'Tiên đề Euclid. Tính chất hai đường thẳng song song' },
      { id: 'l7.3.4', title: 'Định lí và chứng minh định lí' },
    ]
  },
  {
    id: 'c7.4',
    title: 'Chương IV: Tam giác bằng nhau',
    subject: Subject.GEOMETRY,
    grade: 7,
    lessons: [
      { id: 'l7.4.1', title: 'Tổng các góc trong một tam giác' },
      { id: 'l7.4.2', title: 'Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất (c.c.c)' },
      { id: 'l7.4.3', title: 'Trường hợp bằng nhau thứ hai (c.g.c)' },
      { id: 'l7.4.4', title: 'Trường hợp bằng nhau thứ ba (g.c.g)' },
      { id: 'l7.4.5', title: 'Các trường hợp bằng nhau của tam giác vuông' },
      { id: 'l7.4.6', title: 'Tam giác cân. Đường trung trực của đoạn thẳng' },
    ]
  },
  {
    id: 'c7.5',
    title: 'Chương V: Thu thập và biểu diễn dữ liệu',
    subject: Subject.STATISTICS,
    grade: 7,
    lessons: [
      { id: 'l7.5.1', title: 'Thu thập và phân loại dữ liệu' },
      { id: 'l7.5.2', title: 'Biểu đồ hình quạt tròn' },
      { id: 'l7.5.3', title: 'Biểu đồ đoạn thẳng' },
    ]
  },
  {
    id: 'c7.8',
    title: 'Chương VIII: Làm quen với biến cố và xác suất của biến cố',
    subject: Subject.STATISTICS,
    grade: 7,
    lessons: [
      { id: 'l7.8.1', title: 'Làm quen với biến cố' },
      { id: 'l7.8.2', title: 'Làm quen với xác suất của biến cố' },
    ]
  },

  // ================= LỚP 8 =================
  {
    id: 'c8.1',
    title: 'Chương I: Đa thức',
    subject: Subject.ALGEBRA,
    grade: 8,
    lessons: [
      { id: 'l8.1.1', title: 'Đơn thức' },
      { id: 'l8.1.2', title: 'Đa thức' },
      { id: 'l8.1.3', title: 'Phép cộng và phép trừ đa thức' },
      { id: 'l8.1.4', title: 'Phép nhân đa thức' },
      { id: 'l8.1.5', title: 'Phép chia đa thức cho đơn thức' },
    ]
  },
  {
    id: 'c8.2',
    title: 'Chương II: Hằng đẳng thức đáng nhớ',
    subject: Subject.ALGEBRA,
    grade: 8,
    lessons: [
      { id: 'l8.2.1', title: 'Hằng đẳng thức đáng nhớ (Bình phương)' },
      { id: 'l8.2.2', title: 'Hằng đẳng thức đáng nhớ (Lập phương)' },
      { id: 'l8.2.3', title: 'Phân tích đa thức thành nhân tử' },
    ]
  },
  {
    id: 'c8.3',
    title: 'Chương III: Tứ giác',
    subject: Subject.GEOMETRY,
    grade: 8,
    lessons: [
      { id: 'l8.3.1', title: 'Tứ giác' },
      { id: 'l8.3.2', title: 'Hình thang cân' },
      { id: 'l8.3.3', title: 'Hình bình hành' },
      { id: 'l8.3.4', title: 'Hình chữ nhật' },
      { id: 'l8.3.5', title: 'Hình thoi và Hình vuông' },
    ]
  },
  {
    id: 'c8.4',
    title: 'Chương IV: Định lí Thalès',
    subject: Subject.GEOMETRY,
    grade: 8,
    lessons: [
      { id: 'l8.4.1', title: 'Định lí Thalès trong tam giác' },
      { id: 'l8.4.2', title: 'Đường trung bình của tam giác' },
      { id: 'l8.4.3', title: 'Tính chất đường phân giác của tam giác' },
    ]
  },
  {
    id: 'c8.5',
    title: 'Chương V: Dữ liệu và biểu đồ',
    subject: Subject.STATISTICS,
    grade: 8,
    lessons: [
      { id: 'l8.5.1', title: 'Thu thập và phân loại dữ liệu' },
      { id: 'l8.5.2', title: 'Biểu diễn dữ liệu bằng bảng, biểu đồ' },
      { id: 'l8.5.3', title: 'Phân tích số liệu thống kê dựa vào biểu đồ' },
    ]
  },
  {
    id: 'c8.6',
    title: 'Chương VI: Phân thức đại số',
    subject: Subject.ALGEBRA,
    grade: 8,
    lessons: [
      { id: 'l8.6.1', title: 'Phân thức đại số' },
      { id: 'l8.6.2', title: 'Phép cộng, trừ phân thức' },
      { id: 'l8.6.3', title: 'Phép nhân, chia phân thức' },
    ]
  },
  {
    id: 'c8.8',
    title: 'Chương VIII: Mở đầu về tính xác suất của biến cố',
    subject: Subject.STATISTICS,
    grade: 8,
    lessons: [
      { id: 'l8.8.1', title: 'Kết quả có thể và kết quả thuận lợi' },
      { id: 'l8.8.2', title: 'Cách tính xác suất của biến cố bằng tỉ số' },
      { id: 'l8.8.3', title: 'Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng' },
    ]
  },

  // ================= LỚP 9 =================
  {
    id: 'c9.1',
    title: 'Chương I: Hệ phương trình bậc nhất hai ẩn',
    subject: Subject.ALGEBRA,
    grade: 9,
    lessons: [
      { id: 'l9.1.1', title: 'Phương trình bậc nhất hai ẩn' },
      { id: 'l9.1.2', title: 'Hệ hai phương trình bậc nhất hai ẩn' },
      { id: 'l9.1.3', title: 'Giải hệ phương trình bằng phương pháp thế' },
      { id: 'l9.1.4', title: 'Giải hệ phương trình bằng phương pháp cộng đại số' },
    ]
  },
  {
    id: 'c9.2',
    title: 'Chương II: Phương trình và Bất phương trình bậc nhất một ẩn',
    subject: Subject.ALGEBRA,
    grade: 9,
    lessons: [
      { id: 'l9.2.1', title: 'Phương trình quy về phương trình bậc nhất một ẩn' },
      { id: 'l9.2.2', title: 'Bất đẳng thức và tính chất' },
      { id: 'l9.2.3', title: 'Bất phương trình bậc nhất một ẩn' },
    ]
  },
  {
    id: 'c9.3',
    title: 'Chương III: Căn bậc hai và Căn bậc ba',
    subject: Subject.ALGEBRA,
    grade: 9,
    lessons: [
      { id: 'l9.3.1', title: 'Căn bậc hai và căn thức bậc hai' },
      { id: 'l9.3.2', title: 'Khai phương một tích và một thương' },
      { id: 'l9.3.3', title: 'Biến đổi đơn giản biểu thức chứa căn' },
      { id: 'l9.3.4', title: 'Căn bậc ba' },
    ]
  },
  {
    id: 'c9.4',
    title: 'Chương IV: Hệ thức lượng trong tam giác vuông',
    subject: Subject.GEOMETRY,
    grade: 9,
    lessons: [
      { id: 'l9.4.1', title: 'Tỉ số lượng giác của góc nhọn' },
      { id: 'l9.4.2', title: 'Một số hệ thức về cạnh và góc trong tam giác vuông' },
      { id: 'l9.4.3', title: 'Ứng dụng thực tế của tỉ số lượng giác' },
    ]
  },
  {
    id: 'c9.5',
    title: 'Chương V: Đường tròn',
    subject: Subject.GEOMETRY,
    grade: 9,
    lessons: [
      { id: 'l9.5.1', title: 'Đường tròn. Tính chất đối xứng của đường tròn' },
      { id: 'l9.5.2', title: 'Đường kính và dây của đường tròn' },
      { id: 'l9.5.3', title: 'Khoảng cách từ tâm đến dây' },
      { id: 'l9.5.4', title: 'Vị trí tương đối của đường thẳng và đường tròn' },
      { id: 'l9.5.5', title: 'Tiếp tuyến của đường tròn' },
    ]
  },
  {
    id: 'c9.6',
    title: 'Chương VI: Hàm số y = ax² và Phương trình bậc hai một ẩn',
    subject: Subject.ALGEBRA,
    grade: 9,
    lessons: [
      { id: 'l9.6.1', title: 'Hàm số y = ax² (a ≠ 0)' },
      { id: 'l9.6.2', title: 'Phương trình bậc hai một ẩn' },
      { id: 'l9.6.3', title: 'Công thức nghiệm của phương trình bậc hai' },
      { id: 'l9.6.4', title: 'Hệ thức Viète và ứng dụng' },
    ]
  },
  {
    id: 'c9.7',
    title: 'Chương VII: Tần số và Tần số tương đối',
    subject: Subject.STATISTICS,
    grade: 9,
    lessons: [
      { id: 'l9.7.1', title: 'Bảng tần số và tần số tương đối' },
      { id: 'l9.7.2', title: 'Biểu đồ tần số và biểu đồ tần số tương đối' },
    ]
  },
  {
    id: 'c9.8',
    title: 'Chương VIII: Xác suất của biến cố',
    subject: Subject.STATISTICS,
    grade: 9,
    lessons: [
      { id: 'l9.8.1', title: 'Phép thử ngẫu nhiên và không gian mẫu' },
      { id: 'l9.8.2', title: 'Xác suất của biến cố' },
    ]
  }
];
