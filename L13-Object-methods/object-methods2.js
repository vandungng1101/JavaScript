// Đóng băng 1 object: không thêm, sửa, xóa method được
const obj1 = { a: 1, b: 2, c: 3 };
Object.freeze(obj1);
obj1.d = 4; // add
obj1.a = 11; // edit
delete obj1.b; // delete
console.log(obj1); // { a: 1, b: 2, c: 3 }

// Kiểm tra object đóng băng hay chưa true/false
console.log(Object.isFrozen(obj1)); // true

// Niêm phong object, chỉ cho sửa, không cho thêm xóa method
const obj2 = { a: 1, b: 2, c: 3 };
Object.seal(obj2);
obj2.d = 4; // add
obj2.a = 11; // edit
delete obj2.b; // delete
console.log(obj2); // { a: 11, b: 2, c: 3 }

// Kiểm tra object niêm phong hay chưa true/false
console.log(Object.isSealed(obj2)); // true

// Object.is() so sánh xem hai giá trị có giống nhau không
// Tương tự ===, sẽ có một số khác biệt trong so sánh NaN và -0 với +0
console.log(Object.is(12, 12)); // true
console.log(Object.is("hello", "hello")); // true

console.log(Object.is(NaN, NaN)); // true
console.log(NaN === NaN); // false

console.log(Object.is(-0, +0)); // false // so sánh tuyệt đối
console.log(-0 === +0); // true

// Kiểm tra object có chứa method cụ thể hay không
const obj3 = {
  name: "Dung",
  age: 24,
};
console.log(Object.hasOwn(obj3, "name")); // true

// Object.groupBy() Sử dụng để nhóm các giá trị trong một Object dựa trên một tiêu chí cụ thể
// Xuất hiện từ T3/2024 hoạt động từ NodeJS 22.x.x trở lên
const inventories = [
  { name: "aspargus", type: "vegetables", quantity: 5 },
  { name: "goat", type: "meat", quantity: 5 },
  { name: "bananas", type: "fruits", quantity: 5 },
  { name: "apple", type: "fruits", quantity: 5 },
  { name: "fish", type: "meat", quantity: 5 },
];

const result = Object.groupBy(inventories, ({ type }) => type);
//const result = Object.groupBy(inventories, (item) => item.type);
console.log(result);
// [Object: null prototype] {
//   vegetables: [ { name: 'aspargus', type: 'vegetables', quantity: 5 } ],
//   meat: [
//     { name: 'goat', type: 'meat', quantity: 5 },
//     { name: 'fish', type: 'meat', quantity: 5 }
//   ],
//   fruits: [
//     { name: 'bananas', type: 'fruits', quantity: 5 },
//     { name: 'apple', type: 'fruits', quantity: 5 }
//   ]
// }

// object destructuring
const user = { name: "Lan", age: 25 };

// Thay vì viết từng dòng:
// const name = user.name;
// const age = user.age;

const { name, age } = user;
console.log(name, age); // "Lan" 25
