// Asyn - Bất đồng bộ JS

// Bài toán đồng bộ - Synchronous
console.log("Line 1");
console.log("Line 2");
console.log("Line 3");

// Bài toán bất đồng bộ - Asynchronous
// Đọc file data và hiển thị data ra ngoài
// Trong thực tế  cần phải tốn thời gian để hoàn thành tùy theo dung lượng file

// Khởi tạo biến lưu data sau khi đọc file
let fileData = null;
console.log("B1: Bắt đầu đọc file");

// Đọc file, giả lập tốn 3 giây
const readFileData = () => {
  setTimeout(() => {
    console.log("B3: Đọc xong dữ liệu, gán dữ liệu cho biến fileData");
    fileData = "data file";
  }, 3000);
};

// Giả lập đọc file data
console.log("B2: Giả lập đang đọc file data, thực thi hàm");
readFileData();

// In ra kết quả
console.log("B4: result: ", fileData);
