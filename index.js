// let r = 7;
// let pi = 0;

// //hitung luas
// if (r % 7 != 0) {
//   pi = 3.14;
// } else {
//   pi = 22 / 7;
// }

// const luas = pi * r * r;
// const keliling = 2 * pi * r;

// console.log(luas, keliling);

// function hitungLuas(r) {
//   if (r % 7 == 0) {
//     return (22 / 7) * r * r;
//   } else {
//     return 3.14 * r * r;
//   }
// }

// function hitungKeliling(r) {
//   if (r % 7 == 0) {
//     return 2 * (22 / 7) * r;
//   } else {
//     return 2 * 3.14 * r;
//   }
// }

// const luas = hitungLuas(7);
// const keliling = hitungKeliling(7);
// console.log(luas, keliling);

let pi = 0;
let r = 7;
function selectPi(r) {
  return r % 7 == 0 ? 22 / 7 : 3.14;
}

function widthCircum(pi, r) {
  let width = pi * r * r;
  let circum = 2 * pi * r;
  return { width, circum };
}

pi = selectPi(r);
res = widthCircum(pi, r);
console.log("luas: " + res.width, "lingkaran: " + res.circum);
