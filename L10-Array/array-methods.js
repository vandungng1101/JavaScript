let numbers = [1,2,3,4,5];
console.log(numbers.length); // độ dài

// thêm phần tử vào cuối mảng
numbers.push(6);
console.log(numbers);

// xóa phần tử cuối mảng
numbers.pop();
console.log(numbers);

// xóa phần tử đầu tiên mảng
numbers.shift();
console.log(numbers);

// thêm phần tử vào đầu mảng
numbers.unshift(0);
console.log(numbers);

// Lặp qua từng phần tử của mảng
numbers.forEach((number, index)=>{
    console.log(`${index}: ${number}`);
    
})

// Tạo 1 mảng mới với các phần tử biến đổi từ mảng gốc
let squaredNumbers = numbers.map((number)=> {
    return number * number
})

console.log(squaredNumbers);

// Tạo 1 mảng mới, với các phần tử thỏa điều kiện
let soChanNumbers = numbers.filter((number)=> {
    if(number % 2 === 0) {
        return number;
    }
    // return number % 2 === 0
})
console.log(numbers);

console.log(soChanNumbers);

// Tìm phần tử đầu tiên thỏa mãn điêu kiện
let findNumber = numbers.find((number)=>{
    return number > 3;
})

// Tính toán một giá trị duy nhất từ mảng
let sum = numbers.reduce((total, number)=> { // total tham số là 0
    return total + number;
}, 0)

// Kiểm tra xem mảng có ít nhất 1 phần tử thỏa mãn điều kiện hay không, trả về true false
let hasEvenNumber = numbers.some((number)=> {
    return number%2 ===0; // chạy đến phần tử thỏa mãn thì dừng lại
})


