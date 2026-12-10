// Khởi tạo đối tượng Date:

// 1. Không có tham số, tạo với ngày giờ hiện tại
const now = new Date();
console.log(typeof now); // Object
console.log(now); // 2026-12-10T12:45:11.612Z                   MM-DD-YYYY
console.log(now.toLocaleString()); // 12/10/2026, 7:44:35 PM    DD-MM-YYYY

// 2. Chuỗi ngày tháng (ISO hoặc các định dạng khác)
const date1 = new Date("2026-12-08 17:23:23"); // YYYY-MM-DD
console.log("Date1: ", date1.toLocaleString()); // 12/8/2026, 5:23:23 PM    MM-DD-YYYY

// 3. Năm, tháng, ngày, giờ, phút, giây
const date2 = new Date(2026, 7, 17, 17, 23, 23); // Tháng: index : 0-11 // 2026-08-17T10:23:23.000Z
console.log(date2);

// 4. Dùng dấu thời gian - timestamp
const timestampDate = new Date(1796907279481);
console.log(timestampDate); // 2026-12-10T12:54:39.481Z

// Lấy từng phần dữ liệu từ object Date
const currentDate = new Date();
console.log(currentDate);

console.log(currentDate.getFullYear()); // 2026
console.log(currentDate.getMonth()); // 11  Month index: 0-11
console.log(currentDate.getDate()); // 10   Date: 1-31

console.log(currentDate.getHours()); // 19
console.log(currentDate.getMinutes()); // 58
console.log(currentDate.getSeconds()); // 43

console.log(currentDate.getDay()); // 4 => Thurday

// Update: Không có set day
currentDate.setFullYear(2024);
console.log(currentDate.getFullYear()); // 2024

// Khoảng cách 2 ngày
const startDate = new Date("2026-08-11"); // YYYY-MM-DD
console.log(startDate);
const enddate = new Date("2026-08-18");
console.log(enddate);
console.log("Minus: ", enddate - startDate); // 604800000 mms
const diffDays = Math.ceil((enddate - startDate) / (1000 * 60 * 60 * 24)); // 604800000 mms === 1 day
// ceil làm tròn kiểu: 0.0000001 = 1
console.log(diffDays); // 7 days

// Thêm bớt khoảng thời gian
const date22 = new Date();
console.log(date22); // 2026-12-10T13:24:05.553Z

date22.setDate(date22.getDate() + 5);
console.log(date22); // 2026-12-15T13:24:05.553Z

// Định dạng Object date thành String
const date33 = new Date();
console.log(date33); // 2026-12-10T13:26:13.448Z Object
// toISOString() Chuỗi định dạng iso, phổ biến khi làm việc với API backend
console.log(date33.toISOString()); // 2026-12-10T13:26:13.448Z String
// toLocalDateString() và to LocalTimeString():
// Định dạng riêng ngày tháng hoặc thời gian theo ngôn ngữ người dùng
console.log(date33.toLocaleString()); // 12/10/2026, 8:29:46 PM

console.log(date33.toLocaleDateString()); // 12/10/2026
console.log(date33.toLocaleTimeString()); // 8:29:19 PM

// toDateString() và toTimeString() trả về định dạng người dùng
console.log(date33.toDateString()); // Thu Dec 10 2026
console.log(date33.toTimeString()); // 20:30:50 GMT+0700 (Indochina Time)
