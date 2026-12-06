# codemanbilgisayar.js — cizUst() (satır 1481)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizUst-2.md)

```javascript
// =====================================================================
//  UST BAR + DOK
// =====================================================================
function cizUst(A, p, st, L, t) {
    var W = L.W, H = L.H, TB = L.TB;
    A.gr(0, 0, W, TB, alfa(t.bg, 0xee), alfa(t.bg, 0xd0));
    A.r(0, TB, W, 1, alfa(t.cizgi, 0xcc));
    // logo
    A.yr(4, 3, 4, 4, t.vurgu2); A.yr(9, 3, 4, 4, t.vurgu);
    A.yr(4, 8, 4, 4, t.vurgu); A.yr(9, 8, 4, 4, t.vurgu2);
    A.hov(2, 0, 70, TB, 0x14ffffff);
    A.hit(2, 0, 70, TB, "ovl:baslat");
    A.t("AthenaOS", 17, R((TB - 7) / 2), t.yazi, 0);
    var u = uygulama(st.app);
    var baslik = st.app === "masaustu" ? "Masaustu" : (u ? u.ad : "");
    A.t("|", 62, R((TB - 7) / 2), t.cizgi, 0);
    A.tk(baslik, 68, R((TB - 7) / 2), 90, t.vurgu2, 0);
    // orta: tarih
    var n = nowMs();
    if (W >= 440) A.t(gunAdi(n) + ", " + new Date(n).getDate() + " " + ayAdi(n), W / 2, R((TB - 7) / 2), t.soluk, 0.5);
    // sag: saat, bildirim, kapat
    var ay = ayarlarAl(p);
    var x = W - 4;
    A.hov(x - 16, 1, 16, TB - 2, 0x30ff5050);
    A.i("close", x - 8, TB / 2, 0xffff8a8a);
    A.hit(x - 16, 0, 16, TB, "kapat");
    x -= 20;
    var okm = okunmamisSay(p) + okunmamisHaber(p);
    A.hov(x - 16, 1, 16, TB - 2, 0x20ffffff);
    A.i("bubble", x - 8, TB / 2, st.ovl === "bildirim" ? t.vurgu2 : t.yazi);
    if (okm > 0) A.rozet(x + 1, 0, okm > 9 ? "9+" : okm);
    A.hit(x - 16, 0, 16, TB, "ovl:bildirim");
    x -= 22;
    A.t(tsSaat(n, ay.saat24), x, R((TB - 7) / 2), t.yazi, 1);
    var sayi = oyuncuListesi().length;
    if (W >= 520) {
        x -= gen(tsSaat(n, ay.saat24)) + 10;
        A.i("server", x - 6, TB / 2, t.iyi);
        A.t(String(sayi), x - 15, R((TB - 7) / 2), t.soluk, 1);
    }

    // ---- dok ----
    var s = L.DK - 8;
```
