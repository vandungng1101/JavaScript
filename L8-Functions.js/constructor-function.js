// Constructor function - Hàm khởi tạo
// Dùng để tạo đối tượng mới, dùng với new

function user(userId, userName) {
  this.userId = userId;
  this.userName = userName;

  this.info = function info () {
    console.log(`Info: ${this.userID} and ${this.userName}`);
  };
}

user1 = new user(`id001`,`uhhdhdhd`);
console.log(user1);
