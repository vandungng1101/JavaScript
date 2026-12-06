// Object - Đối tượng
// Lưu trữ và quản lý dữ liệu phức tạp
// Đối tượng bao gồm các cặp key: value
// Mỗi key là String
// Value có thể là bất kỳ kiểu dữ liệu nào: Array, object,...

// Cách 1: Tạo Object qua Object literal
let user = {
  userId: "Id3376553",
  userName: "user1",
  info: function () {
    console.log(`Info: userID: ${this.userId} and userName: ${this.userName}`);
  },
  hobbies: [`soccer`, `coding`, `singing`],
  position: {
    fullstack: false,
    frontend: false,
    backend: true,
  },
};

// Cách 2: Tạo Object qua new Object()
let person = new Object();
person.name = `Nguyen Van Dung`;
person.age = 24;
person.hobbies = [`soccer`, `coding`, `singing`];
person.position = {
  fullstack: false,
  frontend: false,
  backend: true,
};

// 2 cách truy cập đến thuộc tính
console.log(person['name']);
console.log(person.name);

// Thêm sửa xóa
person.id = 'p464366363';
console.log(person);

person.name = `Data`;
console.log(person);

delete person.id;
console.log((person));

// Lặp qua các thuộc tính

// Đối tượng chứa các thuộc tính là method function





