// Call Back
// Là 1 hàm được truyền dưới dạng tham số vào một hàm khác và được gọi sau khi hàm kia được thực hiện xong

/**
 *
 * @param {String} name
 * @param {Function} callback
 */

const greet = (name, callback) => {
  console.log(`Hello ${name}`);
  callback();
};

greet("JavaScript", () => {
  console.log("Done!");
});

// Call back để giải quyết bất đồng bộ:
// Khởi tạo biến lưu data sau khi đọc file
let fileData = null;
console.log("B1: Bắt đầu đọc file");

// Đọc file, giả lập tốn 3 giây
const readFileData = (callback) => {
  setTimeout(() => {
    console.log("B3: Đọc xong dữ liệu, gán dữ liệu cho biến fileData");
    fileData = "data file";
    callback(fileData);
  }, 3000);
};

// Giả lập đọc file data
console.log("B2: Giả lập đang đọc file data, thực thi hàm");
readFileData(() => {
  console.log("B4: result: ", fileData);
});

// In ra kết quả
console.log("B4: result: ", fileData);

// Gọi APIs bất đồng bộ để lấy dữ liệu theo thứ tự muốn:
const getListPokemons = (apiEndPoint, callback) => {
  const requestAPI = new XMLHttpRequest(); // Chúng ta tạo một đối tượng để chuẩn bị gửi yêu cầu lấy dữ liệu từ API.
  requestAPI.open("GET", apiEndPoint);
  requestAPI.onload = () => {
    // Xử lý dữ liệu
    // Sau khi server phản hồi, đoạn code bên trong onload sẽ được thực thi.
    if (requestAPI.status >= 200 && requestAPI.status <= 299) {
      const responseData = JSON.parse(requestAPI.responseText);
      // Chuyển chuỗi JSON thành JavaScript Object.
      // Dữ liệu server trả về dưới dạng chuỗi (string).
      callback(responseData);
    }
  };
  requestAPI.send();
};
// getListPokemons(
//   "https://pokeapi.co/api/v2/pokemon?limit=10",
//   (responseData) => {
//     console.log("RespondseData: ", responseData);
//     document.getElementById("list-pokemon").innerHTML = responseData.results
//       .map((pokemon) => `<li>${pokemon.name}</li>`)
//       .join("");
//       // map() duyệt qua từng phần tử trong mảng và tạo ra một mảng mới.
//       // join() nối các phần tử trong mảng thành một chuỗi.
//   },
// );

// Khi các hàm call back lồng nhau quá nhiều dẫn đến việc duy trì bảo trì code về sau rất khó khăn
const GetPokemonDetail = (apiEndPoint, callback) => {
  const requestAPI = new XMLHttpRequest(); // Chúng ta tạo một đối tượng để chuẩn bị gửi yêu cầu lấy dữ liệu từ API.
  requestAPI.open("GET", apiEndPoint);
  requestAPI.onload = () => {
    // Xử lý dữ liệu
    // Sau khi server phản hồi, đoạn code bên trong onload sẽ được thực thi.
    if (requestAPI.status >= 200 && requestAPI.status <= 299) {
      const responseData = JSON.parse(requestAPI.responseText);
      // Chuyển chuỗi JSON thành JavaScript Object.
      // Dữ liệu server trả về dưới dạng chuỗi (string).
      callback(responseData);
    }
  };
  requestAPI.send();
};

getListPokemons(
  "https://pokeapi.co/api/v2/pokemon?limit=10",
  (responseData) => {
    console.log("RespondseData: ", responseData);
    document.getElementById("list-pokemon").innerHTML = responseData.results
      .map((pokemon) => `<li>${pokemon.name}</li>`)
      .join("");
    // map() duyệt qua từng phần tử trong mảng và tạo ra một mảng mới.
    // join() nối các phần tử trong mảng thành một chuỗi.

    const charmander = responseData.results.find(
      (pokemon) => pokemon.name === "charmander",
    );
    if (charmander) {
      GetPokemonDetail(charmander.url, (charmanderDetail) => {
        console.log(charmanderDetail);
        document.getElementById("pokemon-detail").innerHTML =
          JSON.stringify(charmanderDetail);
      });
    }
  },
);
