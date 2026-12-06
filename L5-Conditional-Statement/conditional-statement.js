let a = 10;
let b = 20;

if (a < b) {
  console.log(`a < b`);
} else if (a > b) {
  console.log(`a > b`);
} else {
  console.log(`a = b`);
}

let day = new Date().getDay();

switch (day) {
  case 0:
    console.log(`Monday`);
    break;
  case 1:
    console.log(`Tuesday`);
    break;
  case 2:
    console.log(`Wednesday`);
    break;
  case 3:
    console.log(`Thursday`);
    break;
  case 4:
    console.log(`Friday`);
    break;
  case 5:
    console.log(`Saturday`);
    break;
  default:
    console.log(`Sunday`);
    break;
}
