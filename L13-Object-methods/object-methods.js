// Object.create() tạo ra 1 đối tượng mới dựa trên 1 đối tượng cho trước làm nguyên mẫu prototype
const person =  {
    greet() {
        console.log('Hello world');
        
    }
}

const p1 = Object.create(person); // kế thừa
p1.name = 'no name';
console.log(p1.name);
p1.greet();

// Object.assign() sao chép tất cả các thuộc tính từ 1 hay nhiều object vào object đích
// Trả về đối tượng đích
// Nếu 1 thuộc tính đã tồn tại object đích thì sẽ bị ghi đè
// Phương thức này làm thay đổi object đích không thay đổi object nguồn
const originalObject = {
    b: 4,
    c: 5
}

const targetObject = {
    a: 1,
    b: 3
}

const result = Object.assign(targetObject, originalObject);
console.log(originalObject); //{ b: 4, c: 5 }
console.log(targetObject); //{ a: 1, b: 4, c: 5 }
console.log(result); //{ a: 1, b: 4, c: 5 }

// Object.defineProperty() thêm hoặc sửa đổi một thuộc tính trên một object
// có thể kiểm soát chính xác hành vi thuộc tính đó
const obj1 = {};
Object.defineProperty(obj1, 'name', {
    value: 'John',
    writeable:  false // ko cho thay đổi giá trị
})

console.log(obj1.name); // john
obj1.name = 'Lala'; // do writeable là false
console.log(obj1.name); // john

