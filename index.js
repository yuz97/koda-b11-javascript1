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

// let pi = 0;
// let r = 7;
// function selectPi(r) {
//
// if (r % 7 == 0) {
//   pi = 22 / 7;
// } else {
//   pi = 3.14;
// }
// return pi;

// }

// function widthCircum(pi, r) {
//   let width = pi * r * r;
//   let circum = 2 * pi * r;
//   return { width, circum };
// }

// pi = selectPi(r);
// res = widthCircum(pi, r);
// console.log("luas: " + res.width, "lingkaran: " + res.circum);

//membuat object dan method utk menghitung luas dan keliling lingkaran
//jelaskan cara kerjanya didalam readme.md

// const countWidthandCirc = {
//   r: 0,
//   pi: 0,
//   width: 0,
//   circum: 0,
//   selectPi: function () {
//     if (this.r % 7 == 0) {
//       this.pi = 22 / 7;
//     } else {
//       this.pi = 3.14;
//     }
//     return this.pi;
//   },
//   countWidthCircum: function () {
//     // countWidthandCirc.selectPi();
//     this.selectPi();
//     this.width = this.pi * this.r * this.r;
//     this.circum = 2 * this.pi * this.r;
//     return { width: this.width, circum: this.circum };
//   },
// };

// // countWidthandCirc.r = 8;
// countWidthandCirc.r = 7;
// const res = countWidthandCirc.countWidthCircum();

// console.log(res);

function countWidthandCirc(r, callback) {
  if (r % 7 == 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  console.log(callback(pi, r));
}

function countWidth(pi, r) {
  return pi * r * r;
}

function countCircum(pi, r) {
  return 2 * pi * r;
}

countWidthandCirc(7, countWidth);
countWidthandCirc(7, countCircum);
countWidthandCirc(8, countCircum);
