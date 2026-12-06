# codemanbilgisayar.js — doldurBas() (satır 2654)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function doldurBas(dz, x, y, ri) {
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    var hedef = PALET_HARF.charAt(ri), eski = dz[y * W + x];
    if (eski === hedef) return;
    var kuyruk = [x, y], g = 0;
    while (kuyruk.length && g++ < 4000) {
        var cy = kuyruk.pop(), cx = kuyruk.pop();
        if (cx < 0 || cy < 0 || cx >= W || cy >= H || dz[cy * W + cx] !== eski) continue;
        dz[cy * W + cx] = hedef;
        kuyruk.push(cx + 1, cy, cx - 1, cy, cx, cy + 1, cx, cy - 1);
    }
}
```
