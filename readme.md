## Flowchart Hitung luas dan Keliling lingkaran

```mermaid

flowchart TD

    START@{ shape : circle, label : "Start" }
    INPUT@{ shape : lean-r, label : "r" }
    PROSES@{shape : diamond ,label : "r % 7 != 0" }
    OPERATOR@{ shape : rect, label : "Pi = 3.14" }
    OPERATOR2@{ shape :rect, label : "Pi = 22/7" }
    LUAS@{ shape : rect ,label : "luas =  Pi x r x r"}
    KELILING@{ shape : rect ,label : "keliling =  2 x Pi x 3"}

    HASIL@{ shape : lean-r, label : "luas,keliling" }
    FINISH@{ shape : dbl-circ, label : "finish" }

START-->INPUT
INPUT-->PROSES

PROSES--TRUE-->OPERATOR
PROSES--FALSE-->OPERATOR2

OPERATOR-->LUAS
OPERATOR2-->LUAS

LUAS-->KELILING

KELILING-->HASIL
HASIL-->FINISH


```

## Method

1. buat dahulu sebuah object **hitungLuas** = {}
2. dalam object definisikan r sebagai number isi 0 ,pi defenisikan dalam 0,luas definiskan dalam 0,keliling dalam nilai 0 sebagai nilai awal

```javascript
const hitungLuas = {
  r: 0,
  pi: 0,
  luas: 0,
  keliling: 0,
};
```

3. buat method dengan nama **selectPi** utk menetukan nilai Phi yang akan dipakai bernilai **22/7** atau **3.14** jika nilai **r** nanti habis dibagi dengan 7. **return this.pi** agar nilai yg sudah diassign tersimpan

```javascript
selectPi: function () {
    if (this.r % 7 == 0) {
      this.pi = 22 / 7;
    } else {
      this.pi = 3.14;
    }
    return this.pi;
  },
```

4. buat method baru utk hitung luas dan keliling

```javascript
 countWidthCircum: function () {
    // countWidthandCirc.selectPi(); // same value
    this.selectPi(); //same value
    this.width = this.pi * this.r * this.r;
    this.circum = 2 * this.pi * this.r;
    return { width: this.width, circum: this.circum };
  },

```

5. langkah utk menghitung luas dan keliling dengan memanggil method selectPi diisikan paramater didalamnya **hitungLuasKel** dengan mendefine kedalam **res** dan panggil **console.log(res)** buat memanggil

```javascript
countWidthandCirc.r = 8;
// countWidthandCirc.r = 7;
const res = countWidthandCirc.countWidthCircum();

console.log(res);
```
