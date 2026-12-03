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

function hitungLuas(r) {
  if (r % 7 == 0) {
    return (22 / 7) * r * r;
  } else {
    return 3.14 * r * r;
  }
}

function hitungKeliling(r) {
  if (r % 7 == 0) {
    return 2 * (22 / 7) * r;
  } else {
    return 2 * 3.14 * r;
  }
}

const luas = hitungLuas(7);
const keliling = hitungKeliling(7);
console.log(luas, keliling);

function hitungLuasKel(r) {
  let pi = 0;
  let luas = 0;
  let keliling = 0;
  if (r % 7 == 0) {
    pi = 22 / 7;
    luas = pi * r * r;
    keliling = 2 * pi * r;
  } else {
    pi = 3.14;
    luas = pi * r * r;
    keliling = 2 * pi * r;
  }
  return { luas, keliling };
}

console.log(hitungLuasKel(7));
