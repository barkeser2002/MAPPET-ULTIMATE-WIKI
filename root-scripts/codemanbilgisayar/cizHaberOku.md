# codemanbilgisayar.js — cizHaberOku() (satır 2818)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizHaberOku(A, p, st, L, t, x, y, w, h, hb, geri, yetki) {
    A.yr(x, y, w, h, t.pan2);
    var cy = y + 5, bx = x + 6;
    if (geri) { A.btn(x + 4, cy, 16, 14, "haber_geri", "", t, { ikon: "move_left" }); bx = x + 24; }
    var etk = kategoriVarMi(hb.kategori);
    if (etk) {
        var kr = kategoriRenk(etk);
        var kw2 = gen(etk.toUpperCase()) + 8;
        A.yr(bx, cy + 1, kw2, 11, kr);
        A.t(etk.toUpperCase(), bx + kw2 / 2, cy + 3, 0xff0b1220, 0.5);
    } else A.t("HABER", bx, cy + 3, t.soluk, 0);
    if (yetki) A.btn(x + w - 20, cy, 16, 14, "haber_sil:" + hb.id, "", t, { ikon: "remove", tip: "hayalet", fg: t.kotu });
    cy += 16;
    var bas = sar(hb.baslik, w - 14, 3);
    for (var i = 0; i < bas.length; i++) A.t(bas[i], x + 6, cy + i * 10, t.yazi, 0);
    cy += bas.length * 10 + 3;
    A.tk((hb.yazar ? hb.yazar + "  -  " : "") + gunAdi(hb.ts) + " " + tsTarih(hb.ts) + " " + tsSaat(hb.ts, true), x + 6, cy, w - 12, t.soluk, 0);
    cy += 12;
    A.ayrac(x + 4, cy, w - 8, t);
    cy += 5;
    var satir = sar(hb.detay, w - 14, 0);
    var per = Math.max(1, Math.floor((y + h - cy - 6) / 10));
    var maxS = Math.max(0, Math.ceil(satir.length / per) - 1);
    var sayfa = Math.min(st.hokuSayfa || 0, maxS);
    for (var s = 0; s < per; s++) {
        var li = sayfa * per + s;
        if (li >= satir.length) break;
        A.t(satir[li], x + 7, cy + s * 10, t.yazi, 0);
    }
    if (maxS > 0) {
        A.btn(x + w - 20, cy, 16, 14, "haber_okusayfa:-", "", t, { ikon: "move_up", kapali: sayfa <= 0 });
        A.btn(x + w - 20, cy + 18, 16, 14, "haber_okusayfa:+", "", t, { ikon: "move_down", kapali: sayfa >= maxS });
    }
}
```
