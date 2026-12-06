# codemanbilgisayar.js — mayinYerlestir() (satır 3096)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mayinYerlestir(my, gx, gy) {
    var n = my.w * my.h, konan = 0, g = 0;
    var arr = my.may.split("");
    while (konan < my.m && g++ < 5000) {
        var i = Math.floor(Math.random() * n), x = i % my.w, y = Math.floor(i / my.w);
        if (Math.abs(x - gx) <= 1 && Math.abs(y - gy) <= 1) continue;
        if (arr[i] === "1") continue;
        arr[i] = "1"; konan++;
    }
    my.may = arr.join("");
}
```
