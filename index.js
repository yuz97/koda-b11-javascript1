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

const hitungLuas = {
  r: 0,
  pi: 0,
  luas: 0,
  keliling: 0,
  selectPi: function (r) {
    if (r % 7 === 0) {
      this.pi = 22 / 7;
    } else {
      this.pi = 3.14;
    }
    return this.pi;
  },
  hitungLuasKel: function (r) {
    this.pi = this.selectPi(r);
    this.luas = this.pi * this.r * this.r;
    this.keliling = 2 * this.pi * this.r;
    return { luas: this.luas, keliling: this.keliling };
  },
};

const pi = hitungLuas.selectPi(7);
const res = hitungLuas.hitungLuasKel(pi);
console.log(res);
