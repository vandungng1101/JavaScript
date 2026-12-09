// Object.create() tạo ra 1 đối tượng mới dựa trên 1 đối tượng cho trước làm nguyên mẫu prototype
const person = {
  greet() {
    console.log("Hello world");
  },
};

const p1 = Object.create(person); // kế thừa
p1.name = "no name";
console.log(p1.name);
p1.greet();

// Object.assign() sao chép tất cả các thuộc tính từ 1 hay nhiều object vào object đích
// Trả về đối tượng đích
// Nếu 1 thuộc tính đã tồn tại object đích thì sẽ bị ghi đè
// Phương thức này làm thay đổi object đích không thay đổi object nguồn
const originalObject = {
  b: 4,
  c: 5,
};

const targetObject = {
  a: 1,
  b: 3,
};

const result = Object.assign(targetObject, originalObject);
console.log(originalObject); //{ b: 4, c: 5 }
console.log(targetObject); //{ a: 1, b: 4, c: 5 }
console.log(result); //{ a: 1, b: 4, c: 5 }

// Object.defineProperty() thêm hoặc sửa đổi một thuộc tính trên một object
// có thể kiểm soát chính xác hành vi thuộc tính đó
const obj1 = {};
Object.defineProperty(obj1, "name", {
  value: "John",
  writeable: false, // ko cho thay đổi giá trị
});

console.log(obj1.name); // john
obj1.name = "Lala"; // do writeable là false
console.log(obj1.name); // john

// Object.definedProperties() thêm hoặc sửa nhiều thuộc tính trên một đối tượng cùng lúc,
// cũng có thể kiểm soát chính xác hành vi của các thuộc tính đó
const obj2 = {};
Object.defineProperties(obj2, {
  firstName: {
    value: "Hoang",
    writable: true,
  },
  lastName: {
    value: "singer",
    writable: false,
  },
});
console.log(obj2.firstName); // Hoang
console.log(obj2.lastName); // Singer
obj2.firstName = "new";
obj2.lastName = "new2";
console.log(obj2.firstName); // new
console.log(obj2.lastName); // Singer

// Object.keys() trả về mảng chứa toàn bộ tên thuộc tính của một object
const obj3 = {
  a: 1,
  b: 2,
  c: 3,
};
console.log(Object.keys(obj3)); // [ 'a', 'b', 'c' ]

// Object.values() trả về mảng chứa toàn bộ giá trị thuộc tính của một object
const obj4 = {
  a: 1,
  b: 2,
  c: 3,
};
console.log(Object.values(obj4)); // [ 1, 2, 3 ]

// Object.entries() trả về mảng chứa key, value của một object
const obj5 = {
  a: 1,
  b: 2,
  c: 3,
};
console.log(Object.entries(obj5)); // [ [ 'a', 1 ], [ 'b', 2 ], [ 'c', 3 ] ]

// Object.fromEntries() biến đổi mảng key value vè object
entriesTest = [
  ["a", 1],
  ["b", 2],
  ["c", 3],
];
obj6 = Object.fromEntries(entriesTest);
console.log(obj6); // { a: 1, b: 2, c: 3 }
