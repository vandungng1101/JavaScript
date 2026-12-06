// for khi biết trước số lần lặp

// for(let i=0; i<11; i++) {
//     console.log(i);
// }

// while
// let a = 0;
// while(a<11) {
//     console.log(a);
//     a++;
// }

// do...while
// let b = 0;
// do {
//     console.log(b);
//     b++;
// }
// while(b<11)

// for...in lặp qua các thuộc tính của đối tượng
let personP = {
  fullName: "Nguyen Van P",
  age: 33,
  address: "HaNoi",
  greet: function () {
    console.log("Info: fullname: " + this.fullName + ", age: " + this.age);
    console.log(`Info: fullname: ${this.fullName}, age: ${this.age}`); // String Literals JS
  },
  hobbies: ["music", "football"],
};

for (let key in personP) {
  console.log(`${key}: ${personP[key]}`);
  if (key === "hobbies") {
    console.log(personP[key]); // in ra mảng
  }
}

//for...of lặp qua các giá trị interable của object (những đối tượng có thể lặp): array, string,...
let fruits = ['banana', 'apple', 'orange', 'cherry', 'mango'];
for (let element of fruits) {
    console.log(element);
}

let strEx = 'JavaScript';
for(let str of strEx) {
    console.log(str);
}

