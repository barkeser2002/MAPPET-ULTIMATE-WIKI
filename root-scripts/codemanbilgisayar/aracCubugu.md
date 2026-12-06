# codemanbilgisayar.js — aracCubugu() (satır 2151)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// genislige gore ikon+etiket veya sadece ikon
function aracCubugu(A, x, y, w, h, araclar, t) {
    var bosluk = 3, i, top = 0;
    var gw = [];
    for (i = 0; i < araclar.length; i++) { gw.push(gen(araclar[i][1]) + 24); top += gw[i] + bosluk; }
    var sadeIkon = top > w;
    var bw = sadeIkon ? Math.min(26, Math.floor((w - bosluk * (araclar.length - 1)) / araclar.length)) : 0;
    var cx = x;
    for (i = 0; i < araclar.length; i++) {
        var a = araclar[i];
        var ww = sadeIkon ? bw : gw[i];
        A.btn(cx, y, ww, h, a[0], sadeIkon ? "" : a[1], t, { ikon: a[2], tip: a[3] });
        cx += ww + bosluk;
    }
}
```
