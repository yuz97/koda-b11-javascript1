let r = 7;
const phi1Luas = 3.14;
const phi2Luas = 22 / 7;
const phi1Keliling = 2 * 3.14;
const phi2Keliling = 2 * (22 / 7);
let luas;
let keliling;

//hitung luas
if (r % 7 != 0) {
  luas = phi1Luas * r;
  keliling = phi1Keliling * r;
  console.log("luas: " + luas, "keliling: " + keliling);
} else {
  luas = phi2Luas * r;
  keliling = phi2Keliling * r;
  console.log("luas: " + luas, "keliling: " + keliling);
}
