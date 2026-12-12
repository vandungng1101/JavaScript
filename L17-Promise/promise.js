// Promise là một đối tượng trong JS đại diện cho một tác vụ bất đồng bộ cần thời gian chờ để hoàn thành
let testPromise = new Promise((resolve, reject) => {
  // Giả lập một tác vụ bất đồng bộ gọi API
  let callApiSuccess = true;
  setTimeout(() => {
    if (callApiSuccess) {
      resolve("sau 2s: Đã gọi API thành công");
    } else {
      reject("sau 2s: Đã gọi API, thất bại!");
    }
  }, 2000);
});

console.log(testPromise); // Promise { <pending> }

// Có 3 trạng thái:
// Pending - đang chờ
// Fulfilled - thành công
// Rejected - thất bại
// Xử lý kết quả của promise bằng cách sử dụng .then() .catch() .finally()

testPromise
  .then((result) => {
    // Khi thành công
    console.log(result);
  })
  .catch((error) => {
    // Khi thất bại
    console.log(error);
  })
  .finally(() => {
    // Luôn luôn chạy
    console.log("Hoàn tất xử lý promise");
  });

// Sử dụng promise giải quyết vấn đề bất đồng bồ thay vì dùng call back
// Khởi tạo biến lưu data sau khi đọc file
let fileData = null;
console.log("B1: Bắt đầu đọc file");

// Đọc file, giả lập tốn 3 giây
const readFileData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("B3: Đọc xong dữ liệu, gán dữ liệu cho biến fileData");
      fileData = "data file";
      //resolve(fileData);
      reject("Error");
    }, 3000);
  });
};
// console.log(readFileData());
readFileData()
  .then((fileData) => {
    console.log(fileData);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("B4: Done!");
  });

// Ví dụ thực tế dùng promise xử lý các APIs bất đồng bộ
//  https://pokeapi.co/
const getListPk = (limit = 10) => {
  // fetch() trả về Promise nên không cần return new Promise
  return fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`, {
    method: "GET",
  })
    .then((rawResponse) => {
      console.log(rawResponse);
      // resopnse dạng raw, nếu muốn lấy data phải thông qua rawResponse.json()
      // rawResponse.json() trả về Promise nên cần .then() mới get được data - Một kiểu promise hell
      rawResponse
        .json()
        .then((pokemon) => {
          console.log(`lst pokemon: `, pokemon);
        }) // vẫn có hoặc không có catch, finally bình thường
        .finally(() => {
          console.log("Get lst pokemon completed!");
        });
    })
    .catch((error) => {
      console.log(error);
    })
    .finally(() => {
      console.log("Done!");
    });
};
getListPk(10);

// Promise hell khá tương tự call back
// Khi tác vụ sau phải dựa vào kết quả tác vụ trước nên phải lồng then -> promise hell
