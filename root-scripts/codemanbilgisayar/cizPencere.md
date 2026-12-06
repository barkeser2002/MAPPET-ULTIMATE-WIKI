# codemanbilgisayar.js — cizPencere() (satır 1557)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  PENCERE CERCEVESI
// =====================================================================
function cizPencere(A, st, L, t) {
    var u = uygulama(st.app);
    A.sh(L.wx, L.wy, L.ww, L.wh, 8);
    A.yr(L.wx, L.wy, L.ww, L.wh, t.cizgi);
    A.yr(L.wx + 1, L.wy + 1, L.ww - 2, L.wh - 2, t.pan);
    A.gr(L.wx + 1, L.wy + 1, L.ww - 2, L.TH, t.pan3, t.pan2);
    A.r(L.wx + 2, L.wy + 1, L.ww - 4, 1, 0x22ffffff);
    A.r(L.wx + 1, L.wy + L.TH + 1, L.ww - 2, 1, t.cizgi);
    if (u) {
        A.gr(L.wx + 5, L.wy + 3, 11, 11, u.r1, u.r2);
        A.t(u.ad, L.wx + 21, L.wy + 5, t.yazi, 0);
    }
    // sag kontroller
    var bx = L.wx + L.ww - 18;
    A.hov(bx, L.wy + 2, 15, L.TH - 2, 0x40ff5050);
    A.i("close", bx + 7, L.wy + 1 + L.TH / 2, t.soluk);
    A.hit(bx, L.wy + 1, 15, L.TH, "masaustu");
    bx -= 17;
    A.hov(bx, L.wy + 2, 15, L.TH - 2, 0x20ffffff);
    A.i("minimize", bx + 7, L.wy + 1 + L.TH / 2, t.soluk);
    A.hit(bx, L.wy + 1, 15, L.TH, "masaustu");
}
```
