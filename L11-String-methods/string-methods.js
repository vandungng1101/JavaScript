
// Trả về ký tự tại một vị trí cụ thể trong chuỗi.
// Vị trí bắt đầu từ 0.
// Trả về string rỗng nếu vị tri không tồn tại
const str1 = 'hello world';
console.log(str1.charAt(0)); // h
console.log(str1.charAt(2)); // l


// được sử dụng để nối hai hoặc nhiều chuỗi lại với nhau
// Trả về một chuỗi mới
// Không làm thay đổi mảng gốc
const str2 = 'hello world';
const str22 = ' ';
const str3 = 'java';
console.log(str2.concat(str22).concat(str3)); // hello world java


// Kiểm tra chuỗi có chứa một chuỗi con cụ thể hay không
// Trả về true nếu chuỗi con được tìm thấy không thì false
const str4 = 'Hello java';
const str4re = str4.includes('java');
console.log(str4re); // true


// Trả về index của lần xuất hiện đầu tiên của chuỗi con trong chuỗi.
// Không tìm thấy trả về -1
const str5 = 'Hello java';
const str5re = str5.indexOf('java');
console.log(str5re); //6 

// Chia chuỗi thành một mảng các chuỗi con dựa trên 1 ký tự nhận diện.
// Không làm thay đổi chuỗi gốc ban đầu
const str6 = 'Hello java php js';
const str66 = str6.split(' ');
console.log(str66); // [ 'Hello', 'java', 'php', 'js' ]



// Trả về chuỗi con từ một chuỗi gốc ban đầu, từ startIndex đến endIndex(ko bao gồm)
// Không làm thay đổi chuỗi gốc ban đầu
// Nếu start > end thì trả về chuỗi rỗng
const str7 = 'Hello java php js';
const str77 = str7.slice(6,9); // [6,9)
console.log(str77); //jav

// substring() Khá giống slice, trả chuỗi con từ chuỗi gốc ban đầu từ starIndex đến endIndex(ko bao gồm).
// Nếu để startIndex > endIndex thì sẽ đổi vị trí lại cho nhau


// in hoa và in thường
const test1 = 'Hello';
console.log(test1.toUpperCase()); // HELLO
console.log(test1.toLowerCase()); // hello

// xóa rỗng đầu và cuối
const test2 = ' hello ';
console.log(test2.length); // 7
console.log(test2.trim().length); //5

// thay thế
const test3 = 'Hello java';
console.log(test3.replace('java', 'php')); // hello php

// match(regex)
// Tìm kiếm và trả về một mảng chứa kết quả khớp với biểu thức chính quy regex trong chuỗi
// Không có kết quả khớp trả về null
// Chỉ trả về kết quả của lần xuất hiện đầu tiên
// Muốn trả về tất cả các kết quả  thì dùng flag g (global)
let str = "Tôi có 2 quả táo và 3 quả cam";

let result = str.match(/\d/g);
console.log(result);// ["2"]


let result2 = str.match(/\d/);
console.log(result2); // ["2", "3"]



// search(regex)
// tìm kiếm theo đầu vào là một biểu thức chính quy regex trong chuỗi
// Trả về index tại vị trí lần xuất hiện đầu tiên của chuỗi trong regex. 
// Không tìm thấy trả về -1
let str11 = "Hello World";
console.log(str11.search(/World/)); // 6

let str12 = "Tôi có 25 quả táo";
console.log(str12.search(/[0-9]/)); // 7

// startsWith() true/false
// Kiểm tra chuỗi có bắt đầu bằng một chuỗi con cụ thể hay không
const testa = 'hello java php';
console.log(testa.startsWith('he')); // true


// endsWith() true/false
// Kiểm tra chuỗi có kết thúc bằng một chuỗi con cụ thể hay không
const testb = 'hello java php';
console.log(testb.endsWith('p')); // true




