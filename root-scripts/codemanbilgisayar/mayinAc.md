# codemanbilgisayar.js — mayinAc() (satır 3107)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mayinAc(my, x, y) {
    var acik = my.acik.split(""), kuyruk = [x, y], g = 0;
    while (kuyruk.length && g++ < 1000) {
        var cy = kuyruk.pop(), cx = kuyruk.pop(), i = cy * my.w + cx;
        if (cx < 0 || cy < 0 || cx >= my.w || cy >= my.h || acik[i] === "1" || my.bay.charAt(i) === "1") continue;
        acik[i] = "1";
        if (my.may.charAt(i) !== "1" && mayinKomsu(my, cx, cy) === 0)
            for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) if (dx || dy) kuyruk.push(cx + dx, cy + dy);
    }
    my.acik = acik.join("");
}
```
