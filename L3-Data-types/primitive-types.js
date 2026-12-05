// Primitive types - Kiểu dữ liệu nguyên thủy

// Các giá trị nguyên thủy được lưu trữ trong ngăn xếp - stack 
// let age = 20;
// let name = "An";
// let isStudent = true;

// Khi giá trị nguyên thủy được gán cho một biến, giá trị này không thể thay đổi
// let name = "An";
// name[0] = "B";
// console.log(name); // "An"

// Khi thay đổi giá trị một biến, một bản sao độc lập của giá trị sẽ được tạo ra
// let a = 10;

// let b = a;

// b = 20;

// console.log(a); // 10
// console.log(b); // 20

// ----------------------
// Các kiểu dữ liệu nguyên thủy

// Number: số nguyên và số thập phân
let numA = 100;
let numB = 200.999;

// String: chuỗi ký tự
let strA = 'Code JavaScript';
let strB = "Java";
let strC = `JavaScript`;

// Boolean: Giá trị đúng - true và giá trị sai - false
let male = true;
let female = false;

// null: Rống hay không có gì, kiểu dữ liệu là một object
let nullA = null;

// undefined: một biến chưa được gán giá trị
let undA = undefined;

// symbol - es6 - Đại diện cho một giá trị độc nhất unique
// Thường dùng làm khóa hoặc id cho các object
let uniqueId = Symbol('id525241dgdjdjj2222');

// BigInt - es2020 - đại diện cho số nguyên rất lớn, lớn hơn Number
let BigIntA = BigInt(363352625626277373773);

let BigIntB = 373746464525253663n;

//* Kiểm tra kiểu dữ liệu dùng typeof
let number_a = 100;
console.log("Data types of number_a: ", typeof number_a);

