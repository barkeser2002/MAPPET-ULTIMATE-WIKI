# codemanbilgisayar.js — cizMasaustu() (satır 1615)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cizMasaustu.md) · [sonraki](cizMasaustu-3.md)

```javascript
    buyukYazi(A, saat, wx + R((wW - bw) / 2), wy + 8, k, 0xffffffff, 0x66000000);
    A.t(gunAdi(n) + ", " + new Date(n).getDate() + " " + ayAdi(n) + " " + new Date(n).getFullYear(), wx + wW / 2, wy + 5 * k + 14, t.soluk, 0.5);
    wy += hS + 6;

    // posta widget
    var kutu = benimKutu(p), son = mailListe(kutu, "gelen", "", false);
    var okm = klasorSay(kutu, "gelen");
    var hP = L.kucuk ? 46 : 58;
    A.yr(wx, wy, wW, hP, alfa(t.bg, 0x99));
    A.cerceve(wx, wy, wW, hP, alfa(0xffffff, 0x14));
    A.i("bubble", wx + 10, wy + 9, 0xff8fb4ff);
    A.t("Posta", wx + 20, wy + 5, t.yazi, 0);
    A.t(okm ? okm + " yeni" : "Yeni posta yok", wx + wW - 6, wy + 5, okm ? t.uyari : t.soluk, 1);
    var sat = L.kucuk ? 2 : 3;
    for (var j = 0; j < sat && j < son.length; j++) {
        var m = son[j];
        var yy = wy + 18 + j * 11;
        if (!m.okundu) A.r(wx + 6, yy + 3, 3, 3, t.vurgu2);
        A.tk(m.kim + ": " + m.konu, wx + 12, yy, wW - 18, m.okundu ? t.soluk : t.yazi, 0);
    }
    A.hov(wx, wy, wW, hP, 0x12ffffff);
    A.hit(wx, wy, wW, hP, "app:posta");
    wy += hP + 6;

    // haber widget
    if (wy + 40 < alt) {
        var hs = haberleriAl().slice(0).sort(function (a, b) { return b.ts - a.ts; });
        var hH = Math.min(L.kucuk ? 40 : 52, alt - wy);
        A.yr(wx, wy, wW, hH, alfa(t.bg, 0x99));
        A.cerceve(wx, wy, wW, hH, alfa(0xffffff, 0x14));
        A.i("bookmark", wx + 10, wy + 9, 0xff86efac);
        A.t("Son Haber", wx + 20, wy + 5, t.yazi, 0);
        if (hs.length) {
            A.r(wx + 6, wy + 18, 2, hH - 24, kategoriRenk(hs[0].kategori));
            var sl = sar(hs[0].baslik, wW - 18, L.kucuk ? 2 : 3);
            for (var q = 0; q < sl.length; q++) A.t(sl[q], wx + 12, wy + 18 + q * 10, t.yazi, 0);
```
