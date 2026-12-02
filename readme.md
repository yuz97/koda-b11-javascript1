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
