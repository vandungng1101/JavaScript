// Method Function - Hàm phương thức
// Được khai báo bên trong object
// Được coi 1 là phương thức của Object

let person = {
  name: `Dung`,
  age: 24,

  greet() {
    console.log(`Dung say hi`);
  },

  greet2: function () {
    console.log(`Dung say hello`);
  },

  greet3: () => {
    console.log(`Dung say hello and smile`);
  },
};

person.greet();
person.greet2();
person.greet3();
