// Var
// var nameVar = undefined; // Hoisting
console.log("nameVar: ", nameVar); // nameVar: Undefined Hoisting

var nameVar = "Javascript"; // Hoisting
console.log("nameVar: ", nameVar); // nameVar: Javascript

// => Hoisting là cơ chế trong JavaScript cho phép sử dụng biến var trước dòng khai báo mà không bị lỗi, 
// vì phần khai báo biến được xử lý trước khi code thực thi. Khi đó, biến có giá trị mặc định là undefined.

//*Tái khai báo: Được
var nameVar = "PHP";
console.log("nameVar: ", nameVar);

//*Gán lại: Được
nameVar = "Java";
console.log("nameVar: ", nameVar);


// LET
// Có Hoisting, nhưng không được khởi tạo giá trị mặc định là undefined như var.
// Nên không thể sử dụng biến trước khi khai báo
// console.log("letName: ", letName);

let letName = "Nguyen Van Dung";
console.log("letName: ", letName);

// *Tái khai báo: Không

// *Gán lại: Có
letName = "Van Dung";
console.log("letName: ", letName);



// CONST
// Có Hoisting, nhưng không được khởi tạo giá trị mặc định là undefined như var.
// Không thể sử dụng biến trước khi khai báo
// console.log("constName: ", constName);

const constName = "Say Yes To Heaven";
console.log("constName: ", constName);

// *Tái khai báo: Không
// *Gán lại: Không

