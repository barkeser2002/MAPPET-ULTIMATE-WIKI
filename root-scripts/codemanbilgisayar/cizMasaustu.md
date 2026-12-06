# codemanbilgisayar.js — cizMasaustu() (satır 1615)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cizMasaustu-2.md)

```javascript
function cizMasaustu(A, p, st, L, t) {
    var ust = L.TB + 8, alt = L.H - L.DK - 6;
    var TS = L.kucuk ? 28 : 36;
    var cw = TS + 24, chh = TS + 20;
    var widget = L.W >= 460;
    var wW = widget ? clamp(R(L.W * 0.3), 140, 210) : 0;
    var alanW = L.W - wW - 16;
    var satir = Math.max(1, Math.floor((alt - ust) / chh));
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var a = UYGULAMALAR[i];
        var col = Math.floor(i / satir), row = i % satir;
        var x = 10 + col * cw, y = ust + row * chh;
        if (x + cw > alanW + 10) break;
        var tx = x + R((cw - TS) / 2);
        A.r(tx + 2, y + 3, TS, TS, 0x40000000);
        A.gr(tx + 1, y, TS - 2, TS, a.r1, a.r2);
        A.r(tx, y + 1, 1, TS - 2, a.r1);
        A.r(tx + TS - 1, y + 1, 1, TS - 2, a.r2);
        A.gr(tx + 1, y, TS - 2, R(TS / 2), 0x30ffffff, 0x00ffffff);
        var gs = L.kucuk ? 2 : 2;
        var gx = tx + R((TS - 12 * gs) / 2), gy = y + R((TS - 12 * gs) / 2);
        glifCiz(A, a.glif, gx, gy, gs, 0xf2ffffff, alfa(koyu(a.r2, 0.4), 0xcc));
        A.tk(a.ad, x + cw / 2, y + TS + 3, cw, 0xffffffff, 0.5);
        var r = a.id === "posta" ? okunmamisSay(p) : (a.id === "haber" ? okunmamisHaber(p) : 0);
        if (r > 0) A.rozet(tx + TS + 3, y - 3, r > 99 ? "99+" : r);
        A.hov(x + 2, y - 2, cw - 4, chh - 2, 0x22ffffff);
        A.hit(x + 2, y - 2, cw - 4, chh - 2, "app:" + a.id);
    }
    if (!widget) return;

    // ---- widget sutunu ----
    var wx = L.W - wW - 8, wy = ust - 2;
    var ay = ayarlarAl(p), n = nowMs();
    // saat
    var saat = tsSaat(n, true);
    var k = L.kucuk ? 4 : 5;
    var hS = 5 * k + 30;
    A.yr(wx, wy, wW, hS, alfa(t.bg, 0x99));
    A.cerceve(wx, wy, wW, hS, alfa(0xffffff, 0x14));
    var bw = buyukGen(saat, k);
```
