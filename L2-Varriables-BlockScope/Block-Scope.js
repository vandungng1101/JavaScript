// Block Scope được xác định bởi dấu {}
// Còn gọi là phạm vi một khối

// Biến let và const trong 1 khối chỉ tồn tại trong 1 khối đó
// chỉ có thể sử dụng trong khối mà chúng được khai báo.
// Biến var:
// Phạm vi toàn cục nếu nó được khai báo ngoài hàm
// Phạm vi cụ thể nếu nó được khai báo trong 1 hàm
// => var lắc léo, nên dùng let và const để khai báo

{
  var a = 10;
  let b = 20;
  const c = 30;
  console.log(a); // 10
  console.log(b); // ReferenceError
  console.log(c);
}

console.log(a); // 10
console.log(b); // ReferenceError
console.log(c); // ReferenceError

// let và const có khi ES6 năm 2015
// var có 1995
