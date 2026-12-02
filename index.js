let r = 8;
const phi1Luas = 3.14;
const phi2Luas = 22 / 7;
const phi1Keliling = 2 * 3.14;
const phi2Keliling = 2 * (22 / 7);
let res;

//hitung luas
if (r % 7 != 0) {
  res = phi1Luas * r;
  console.log(res);
} else {
  res = phi2Luas * r;
  console.log(res);
}

//hitung keliling
if (r % 7 != 0) {
  res = phi1Keliling * r;
  console.log(res);
} else {
  res = phi2Keliling * r;
  console.log(res);
}
