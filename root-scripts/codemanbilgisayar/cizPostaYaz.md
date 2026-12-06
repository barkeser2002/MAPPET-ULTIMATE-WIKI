# codemanbilgisayar.js — cizPostaYaz() (satır 2166)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizPostaYaz-2.md)

```javascript
function cizPostaYaz(A, p, st, L, t, x, y, w, h) {
    var yz = st.yaz;
    A.yr(x, y, w, h, t.pan2);
    var baslik = yz.taslakId ? "Taslak" : (yz.mod === "yanit" ? "Yanit" : (yz.mod === "ilet" ? "Ilet" : "Yeni posta"));
    A.i("edit", x + 11, y + 10, t.vurgu2);
    A.t(baslik, x + 20, y + 6, t.yazi, 0);
    A.btn(x + w - 20, y + 3, 16, 14, "posta_vazgec", "", t, { ikon: "close", tip: "hayalet" });
    var lx = x + 6, fw = w - 12, cy = y + 21;
    var etW = 34;
    // kime
    A.t("Kime", lx, cy + 5, t.soluk, 0);
    A.alan(lx + etW, cy, fw - etW, 16, t);
    A.tb("tb_kime", lx + etW + 2, cy, fw - etW - 4, 16);
    cy += 18;
    // oneriler
    var oneriler = aliciOnerileri(yz.kime, 5);
    var ox = lx + etW;
    if (oneriler.length) {
        for (var i = 0; i < oneriler.length; i++) {
            var o = oneriler[i];
            var ow = gen(o.ad) + (o.cevrim ? 14 : 8);
            if (ox + ow > lx + fw) break;
            A.yr(ox, cy, ow, 11, o.cevrim ? alfa(t.iyi, 0x40) : t.pan3);
            if (o.cevrim) A.r(ox + 3, cy + 4, 3, 3, t.iyi);
            A.t(o.ad, ox + (o.cevrim ? 9 : 4), cy + 2, t.yazi, 0);
            A.hov(ox, cy, ow, 11, 0x30ffffff);
            A.hit(ox, cy, ow, 11, "posta_oneri:" + o.ad);
            ox += ow + 3;
        }
    } else {
        A.t("Virgulle birden fazla alici yazabilirsin.", ox, cy + 2, alfa(t.soluk, 0x99), 0);
    }
    cy += 14;
    // konu
    A.t("Konu", lx, cy + 5, t.soluk, 0);
    A.alan(lx + etW, cy, fw - etW, 16, t);
    A.tb("tb_konu", lx + etW + 2, cy, fw - etW - 4, 16);
    cy += 20;
    // govde
    var altH = 44;
    var gh = y + h - altH - cy;
    A.alan(lx, cy, fw, gh, t);
    A.tb("tb_mesaj", lx + 2, cy + 2, fw - 4, gh - 4);
    cy += gh + 4;
    // ek + kargo + onem
    var ex = lx;
    if (yz.ekId) {
```
