// reference - Kiểu dữ liệu tham chiếu

// Các giá trị tham chiếu không lưu trữ trong stack mà sẽ tham chiếu đến địa chỉ của đối tượng trong heap memory
// let person = {
//     name: "An",
//     age: 20
// };
// Các giá trị tham chiếu có thể thay đổi sau khi được tạo ra
// // Thay đổi thuộc tính age
// person.age = 25;

// console.log(person);
// Khi gán một đối tượng B cho đối tượng A, A và B sẽ tham chiếu đến một đối tượng, không tạo ra một bản sao độc lập

// let B = A;

// B.age = 30;

// console.log(A.age); // 30
// console.log(B.age); // 30

//--------------------------
//*Các kiểu dữ liệu tham chiếu:

// Object: đại diện cho một tập hợp các thuộc tính và các phương thức
let personP = {
    fullName: 'Nguyen Van P',
    age: 33,
    address: 'HaNoi',
    greet: function() {
        console.log("Info: fullname: "+ this.fullName + ", age: " + this.age);
        console.log(`Info: fullname: ${this.fullName}, age: ${this.age}`);  // String Literals JS
    }
}

console.log("fullName: ", personP.fullName);

personP.greet();


// Array: một loại đối tượng lưu trữ danh sách các giá trị
// các giá trị bắt đầu index từ 0
let fruits = ['banana', 'apple', 'orange', 'cherry', 'mango'];

console.log(fruits[0]);
console.log(fruits[4]);

// function: đại diện cho các hàm xử lý, một đối tượng đặc biệt
function info(name, age) {
    console.log(`info: name: ${name} and age: ${age}`);
}
let name = 'Dung';
let age = 24;
info(name, age);
