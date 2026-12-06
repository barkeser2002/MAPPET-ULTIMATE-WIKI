# codemanbilgisayar.js — cizUst() (satır 1481)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizUst.md)

```javascript
    var n2 = UYGULAMALAR.length + 2;
    var dw = n2 * (s + 4) + 12;
    var dx = R((W - dw) / 2), dy = H - L.DK + 1;
    A.yr(dx, dy, dw, L.DK - 3, alfa(t.bg, 0xd8));
    A.cerceve(dx, dy, dw, L.DK - 3, alfa(t.cizgi, 0xcc));
    A.r(dx + 2, dy + 1, dw - 4, 1, 0x18ffffff);
    var ix = dx + 6, iy = dy + 2;
    dokKaro(A, ix, iy, s, "more", t.pan3, koyu(t.pan3, 0.3), st.ovl === "baslat", "ovl:baslat", t);
    ix += s + 4;
    A.r(ix - 2, iy + 3, 1, s - 6, t.cizgi);
    ix += 2;
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var a = UYGULAMALAR[i];
        dokKaro(A, ix, iy, s, a.ikon, a.r1, a.r2, st.app === a.id, "app:" + a.id, t);
        var r = 0;
        if (a.id === "posta") r = okunmamisSay(p);
        else if (a.id === "haber") r = okunmamisHaber(p);
        if (r > 0) A.rozet(ix + s + 2, iy - 2, r > 9 ? "9+" : r);
        ix += s + 4;
    }
    dokKaro(A, ix, iy, s, "fullscreen", t.pan3, koyu(t.pan3, 0.3), st.app === "masaustu", "masaustu", t);
}
```
