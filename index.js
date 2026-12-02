let r = 7;
let pi;
let res;

//hitung luas
if (r % 7 != 0) {
  pi = 3.14;
  res = pi * r * r;
  console.log(res);
} else {
  pi = 22 / 7;
  res = 2 * pi * r;
  console.log(res);
}
