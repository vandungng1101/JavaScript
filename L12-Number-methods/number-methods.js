// Làm tròn một số theo số lượng chữ số thập phân được chỉ định
// Kêt quả trả về là String và sẽ làm tròn lên như toán học
const num = 3.125456789;
const fixedNum = num.toFixed(2);
console.log(fixedNum); //3.13

// làm tròn số dựa theo số lượng chữ số chỉ định trước(gồm số nguyên và thập phân)
const num2 = 123.456;
const preciseNum = num2.toPrecision(4); // làm tròn được 4 chữ sô
console.log(preciseNum); //123.5

// toString(radix) chuyển đổi một số thành chuỗi với cơ số (radix) được chỉ định
const num3 = 255; // hệ thập phân
const binaryStr = num3.toString(2); // chuyển đổi sang nhị phân
const hexStr = num3.toString(16); // hệ thập lục phân
console.log(binaryStr); //11111111
console.log(hexStr); //ff
console.log(num3.toString()); // '255'

// Kiểm tra một số có phải là một số hữu hạn hay không true/false
console.log(isFinite(123)); // true
console.log(isFinite(Infinity)); // false
console.log(isFinite(-Infinity)); // false
console.log(isFinite('123')); // true vì khi dùng isFinite sẽ chuyển chuỗi thành number

// Kiểm tra số nguyên: true/false
console.log(Number.isInteger(123)); // true
console.log(Number.isInteger('123')); // false. Không tự chuyển thành number như isfinite

// Kiểm tra số nguyên an toàn: true/false
// Số nguyên an toàn: -(2^53-1) đến 2^53-1
console.log(Number.isSafeInteger(3939933838383838383838388)); // false
console.log(Number.isSafeInteger(393)); // true


// NaN === not a number, xuất hiện khi 1 phép toán không thực hiện được
console.log(0/0); // NaN
console.log(parseInt('sss')); // không chuyển thành số nguyên NaN
console.log(parseFloat('wwd43')); // không chuyển thành số thực NaN
console.log(Number.NaN === NaN); // không so sánh được false

// kiểm tra NaN true/false
console.log(isNaN(0/0)); // true

// Chuyển sang số nguyên, đọc từ trái sang phải nếu không phân tích được thành số thì dừng
console.log(parseInt('123344444')); //123344444


// chuyển sang số thực
console.log(parseFloat('1.2222fdd6566')); // 1.2222

// Trả về giá trị gốc của đối tượng Number
// Dùng trích xuất giá trị số từ đối tượng Number
// Hay dùng lấy giá trị timestamp trong đối tượng Date
const num1 = new Number(1234);
console.log(num1, typeof num1); // [Number: 1234] object

const value = num1.valueOf();
console.log(value); // 1234

console.log(new Date().valueOf()); // trả về timestampt thời điển chạy code. Mã định danh thời gian
console.log(new Date('2026-12-07').valueOf());// 1796601600000


// Giá trị lớn nhất mà JS có thể dại diện
// Một số lớn hơn giá trị này là vô cực
console.log(Number.MAX_VALUE - 1 === Number.MAX_VALUE); // true
console.log(Number.MAX_VALUE - Number.MAX_VALUE === Number.MAX_VALUE); // false

// Number.MIN_VALUE cũng như vậy
// Giá trị dương nhỏ nhất lớn hơn 0 mà js có thể dại diện

// Number.POSITIVE_INFINITY giá trị dương vô cùng có thể đại diện
// Number.NEGATIVE_INFINITY giá trị âm vô cùng có thể dại diện












