function hitungLuas(r) {
  let res;
  if (r % 7 != 0) {
    res = 3.14 * r * r;
  } else {
    res = (22 / 7) * r * r;
  }
  return res;
}

function hitungKeliling(r) {
  let res;
  if (r % 7 != 0) {
    res = 2 * 3.14 * r;
  } else {
    res = ((2 * 22) / 7) * r;
  }
  return res;
}

console.log(hitungLuas(7));
console.log(hitungLuas(5));

console.log(hitungKeliling(7));
console.log(hitungKeliling(5));
