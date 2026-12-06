# codemanskilltree.js — cizArkaV3() (satır 896)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  KATMANLAR
// =====================================================================
function cizArkaV3(g, L) {
    var W = L.W, H = L.H, a = CFG.hudSahne ? 0xb8 : 0xf4;
    kutu(g, 0, 0, W, H, TEMA.cizgi2);
    g.gradient(1, 1, W - 2, H - 2, argb(a, 23, 10, 13), argb(a, 5, 3, 4));
    g.gradient(1, 1, W - 2, L.HH - 1, 0xff2a0d11, 0xff0b0607);
    kutu(g, 1, L.HH, W - 2, 1, TEMA.cizgi2);
    var kose = [[3, 3, 1, 1], [W - 3, 3, -1, 1], [3, H - 3, 1, -1], [W - 3, H - 3, -1, -1]];
    for (var i = 0; i < 4; i++) {
        var k = kose[i];
        kutu(g, k[2] > 0 ? k[0] : k[0] - 12, k[3] > 0 ? k[1] : k[1] - 2, 12, 2, TEMA.altin);
        kutu(g, k[2] > 0 ? k[0] : k[0] - 2, k[3] > 0 ? k[1] : k[1] - 12, 2, 12, TEMA.altin);
    }
    // agac alani + yildizlar
    cerceve(g, L.tx, L.ty, L.tw, L.th, TEMA.cizgi, 0xff07040a);
    var n = Math.floor(L.tw * L.th / 650);
    for (var s = 0; s < n; s++) {
        var x = L.tx + 2 + Math.floor(rnd(s * 7.13 + 1) * (L.tw - 5));
        var y = L.ty + 16 + Math.floor(rnd(s * 3.71 + 2) * (L.th - 19));
        var b = rnd(s * 1.91 + 3), boy = b > 0.93 ? 2 : 1;
        g.rect(x, y, boy, boy, argb(40 + b * 150, 235, 225, 255));
    }
    // kart
    cerceve(g, L.cx, L.cy, L.CW, L.ch, TEMA.cizgi, TEMA.kart);
}
```
