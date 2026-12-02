let r = 0;
const phi1Luas = 3.14;
const phi2Luas = 22 / 7;
const phi1Keliling = 2 * 3.14;
const phi2Keliling = 2 * (22 / 7);
let res;

//hitung luas
if (r % 7 != 0) {
  res = phi1Luas * r;
} else {
  res = phi2Luas * r;
}

//hitung keliling
if (r % 7 != 0) {
  res = phi1Keliling * r;
} else {
  res = phi2Keliling * r;
}
