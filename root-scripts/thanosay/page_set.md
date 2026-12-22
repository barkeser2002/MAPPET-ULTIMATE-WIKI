# thanosay.js — page_set() (satır 1159)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_set-2.md)

```javascript
function page_set(X, col)
{
    var cf = X.cf;
    var i;

    head(col, "Ayarlar");

    slider(col, X, "n_boyut", "Ay boyutu (blok)", 2, 8, cf.boyut);
    slider(col, X, "n_tutma", "Tutma s\u00fcresi (sn)", 5, 60, cf.tutmaSn);
    slider(col, X, "n_cekme", "G\u00f6kten inme (tick)", 20, 200, cf.cekme);
    slider(col, X, "n_hiz", "F\u0131rlatma h\u0131z\u0131", 1, 6, Math.round(cf.hiz));
    slider(col, X, "n_yon", "Hedef takibi (%)", 0, 50, Math.round(cf.yon * 100));
    slider(col, X, "n_patlama", "Patlama g\u00fcc\u00fc", 0, 15, cf.patlama);
    slider(col, X, "n_brad", "Hasar yar\u0131\u00e7ap\u0131", 4, 30, cf.brad);
    slider(col, X, "n_hasar", "Hasar", 0, 2000, cf.hasar);
    slider(col, X, "n_menzil", "Hedef menzili", 30, 300, cf.menzil);
    slider(col, X, "n_cd", "Bekleme (sn)", 0, 120, cf.cd);

    chips(col, X, "arazi", [["0", "Arazi hasar\u0131: Kapal\u0131"], ["1", "Arazi hasar\u0131: A\u00e7\u0131k"]], flt(X, "arazi", cf.arazi ? "1" : "0"));
    chips(col, X, "oyun", [["1", "Oyunculara hasar: Evet"], ["0", "Hay\u0131r"]], flt(X, "oyun", cf.oyuncular ? "1" : "0"));
    chips(col, X, "kal", [["12", "D\u00fc\u015f\u00fck"], ["24", "Orta"], ["48", "Y\u00fcksek"]], flt(X, "kal", String(cf.kalite)));

    var b = col.row(3);

    b.getCurrent().h(18);
    btn(b, "Ayarlar\u0131 Kaydet", "cf.save", BTN.ok);
    btn(b, "Varsay\u0131lana D\u00f6n", "cf.reset", BTN.neu);

    head(col, "Yetkililer  (bo\u015fsa herkes kullanabilir)");

    if (cf.auth.length === 0) line(col, "Liste bo\u015f: scripti \u00e7al\u0131\u015ft\u0131ran herkes kullan\u0131r.", 0x78809c, 11);
```
