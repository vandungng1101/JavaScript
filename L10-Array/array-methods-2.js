// nối hai hoặc nhiều mảng lại với nhau, không làm thay đổi mảng gốc mà trả về 1 mảng mới chứa tất cả các phần tử
// của các mảng được nối
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const concatResult = arr1.concat(arr2);
console.log(concatResult);
console.log(arr1);
console.log(arr2);

// Trả về 1 mảng con ban đầu, từ vị trí startIndex đến endIndex. không làm thay đổi mảng gốc ban đầu
const arr3 = [1, 2, 3];
const sliceResult = arr3.slice(1, 2); // [1,2)
console.log(sliceResult);

// dùng để thay đổi nội dung của mảng bằng cách xóa, thay thế, hoặc thêm phần tử mới. Sẽ làm thay đổi mảng gốc ban đầu
const arr4 = [1, 2, 3, 4, 5];
const result = arr4.splice(1, 4, "a", "b", "c", "d"); //[index,count) chỉ định lấy bao nhiêu và xóa bao nhiêu từ mảng ban đầu, chèn
console.log(result); // [ 2, 3, 4, 5 ]
console.log(arr4); // [ 1, 'a', 'b', 'c', 'd' ]

// Kiểm tra xem tất cả các phần tử trong mảng có thỏa mãn điều kiện của hàm callback hay không.
// Nếu tất cả thỏa mãn trả về true và ngược lại trả về false
const arr5 = [1, 2, 3, 4, 5];
const allPositive = arr5.every((number) => {
  return number > 0; // true
});

// trả về chỉ số index của phần tử đầu tiên trong mảng thỏa điều kiện trong hàm callback. Nếu không có phần tử nào trả về -1
const arr6 = [1, 2, 3, 4, 5];
const findIndex = arr6.findIndex((num) => num > 3); // số 4 index = 3
console.log(findIndex);

// Nối tất cả phần tử trong mảng thành 1 chuỗi String
const arr7 = [1, 2, 3, 4, 5];
const toStringRE = arr7.toString();

// Nối tất cả phần tử trong mảng thành một chuỗi string, (khác với toString ở điểm có thể chỉ định thêm dấu phân cách)
const arr8 = [1, 2, 3, 4, 5];
const joinRe = arr8.join(", ");
console.log(joinRe, typeof joinRe);
