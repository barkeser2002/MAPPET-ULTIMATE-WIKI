# codemanbilgisayar.js — cizToast() (satır 1917)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizToast(O, st, L, t) {
    var to = st.toast;
    if (!to || !to.m || nowMs() - to.ts > 4500) return;
    var s = kes(to.m, Math.min(360, L.W - 60));
    var w = gen(s) + 34, h = 18;
    var x = R((L.W - w) / 2), y = L.H - L.DK - h - 8;
    var renk = to.tip === "hata" ? t.kotu : (to.tip === "iyi" ? t.iyi : t.vurgu);
    O.sh(x, y, w, h, 5);
    O.yr(x, y, w, h, alfa(koyu(t.bg, 0.2), 0xf4));
    O.cerceve(x, y, w, h, alfa(renk, 0xaa));
    O.r(x + 1, y + 2, 2, h - 4, renk);
    O.i(to.tip === "hata" ? "exclamation" : (to.tip === "iyi" ? "saved" : "bubble"), x + 12, y + 9, renk);
    O.t(s, x + 22, y + 6, t.yazi, 0);
}
```
