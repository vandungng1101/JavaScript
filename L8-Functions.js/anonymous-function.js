// Anonymous Function
// Hàm ẩn, hàm không tên
// Thường dùng làm đối số cho các hàm khác
// Trong các hàm xử lý sự kiên gọi là callback (gọi lại)
// Hàm gọi lại

setTimeout(function () {
  console.log("Sau 3 giây sẽ hiện dòng này");
}, 3000);

setTimeout(() => {
  console.log("Sau 5 giây sẽ hiện dòng này");
}, 5000);

let a;
let b;

let sum = (a, b) => {
  console.log(a + b);
};

sum(10, 20);
