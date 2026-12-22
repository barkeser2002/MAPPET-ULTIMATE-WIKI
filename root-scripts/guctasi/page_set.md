# guctasi.js — page_set() (satır 1388)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_set-2.md)

```javascript
function page_set(X, g, ui)
{
    var cf = X.cf;
    var i;
    var en = flt(X, "enerji", cf.enerji ? "1" : "0") === "1";
    var ar = flt(X, "arazi", cf.arazi ? "1" : "0") === "1";
    var op = flt(X, "oyun", cf.oyuncular ? "1" : "0") === "1";

    dcard(g, 124, 52, 190, 232, ACC, false);
    T(g, "GENEL AYARLAR", 134, 60, GOLD, 0);
    dtog(g, ui, "flt.enerji.1", 134, 72, 82, 15, "Enerji: A\u00e7\u0131k", en, ACC);
    dtog(g, ui, "flt.enerji.0", 220, 72, 84, 15, "S\u0131n\u0131rs\u0131z", !en, ACC);
    dslider(g, ui, X, "n_maxEn", "Azami enerji", 134, 94, 170, 50, 500, cf.maxEn, "");
    dslider(g, ui, X, "n_regen", "Yenilenme (enerji/sn)", 134, 120, 170, 1, 20, cf.regen, "");
    dslider(g, ui, X, "n_dmgX", "Hasar \u00e7arpan\u0131", 134, 146, 170, 25, 400, cf.dmgX, "%");
    dslider(g, ui, X, "n_menzil", "I\u015f\u0131n / hedef menzili", 134, 172, 170, 20, 120, cf.menzil, " blok");
    dtog(g, ui, "flt.arazi.0", 134, 204, 82, 15, "Arazi: Korunur", !ar, ACC);
    dtog(g, ui, "flt.arazi.1", 220, 204, 84, 15, "Arazi: Hasar", ar, 0xe53935);
    dtog(g, ui, "flt.oyun.1", 134, 224, 82, 15, "Oyuncuya hasar", op, ACC);
    dtog(g, ui, "flt.oyun.0", 220, 224, 84, 15, "Sadece varl\u0131k", !op, ACC);
    dbtn(g, ui, "cf.save", 134, 250, 82, 20, "KAYDET", 0x2e9e5b, true, "Ayarlar\u0131 kaydet");
    dbtn(g, ui, "cf.reset", 222, 250, 82, 20, "SIFIRLA", 0x7a6a8a, true, "Varsay\u0131lana d\u00f6n");

    dcard(g, 322, 52, 186, 232, GOLD, false);
    T(g, "YETK\u0130L\u0130LER", 332, 60, GOLD, 0);
    T(g, cf.auth.length === 0 ? "Liste bo\u015f: herkes kullanabilir" : "Yaln\u0131zca bu oyuncular kullan\u0131r", 332, 72, 0x8a7a9a, 0);
```
