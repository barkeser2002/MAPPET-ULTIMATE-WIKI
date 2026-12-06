# dovus.js — kareHesapla() (satır 425)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function kareHesapla(K, t) {
    var i = 0;
    while (i < K.length - 1 && K[i + 1].t <= t) i++;
    var A = K[i], B = K[Math.min(i + 1, K.length - 1)];
    var raw = (B.t === A.t) ? 1 : sinirla((t - A.t) / (B.t - A.t), 0, 1);
    var e = ease(raw, B.ez);
    var PA = pozUret(A.pose, t), PB = pozUret(B.pose, t);
    return {
        a: lerp(A.a, B.a, e), b: lerp(A.b, B.b, e),
        h: lerp(A.h, B.h, e) + B.arc * 4 * raw * (1 - raw),
        dy: lerp(A.dy, B.dy, e), P: pozKarisim(PA, PB, yumusat(raw)),
        pose: raw > 0.5 ? B.pose : A.pose
    };
}
```
