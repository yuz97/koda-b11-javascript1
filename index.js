let r = 7;
let pi;
let res;

//hitung luas
if (r % 7 != 0) {
  pi = 3.14;
} else {
  pi = 22 / 7;
}

const luas = pi * r * r;
const keliling = 2 * pi * r;

console.log(luas);
console.log(keliling);
