# spawn.js — ekranGuc() (satır 1384)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranGuc-2.md)

```javascript
function ekranGuc(S, c, p, st, ayar, acik, now)
{
    var i;
    var enerji = enerjiOku(st);
    var frac = enerji / AYAR.enerjiMax;

    // ---- sol: kafatas\u0131 amblemi
    S.card(10, 64, 190, 252, TH.green);

    for (i = 0; i < 24; i++) S.rect(16 + ((i * 53 + 9) % 178), 68 + ((i * 29 + 5) % 230), 1, 1, 0xffffff, 0x20 + (i % 4) * 0x10);

    S.text(SS + "lHELLSPAWN", 105, 70, TH.green, 0.5);
    S.kafatasi(105, 134, 34, frac, acik);

    S.button("do:aura", acik ? "Aura'y\u0131 S\u00f6nd\u00fcr" : "Hellspawn Aurasi", 20, 218, 170, 20, acik ? "ghost" : "primary", "Ye\u015fil cehennem aurası: hasar +%25, saniyede " + AYAR.auraBakim + " enerji");

    if (ayar.lore)
    {
        S.text("KALAN NEKROPLAZMA", 105, 246, TH.dim, 0.5);
        S.text(SS + "l" + binlik(rezervOku(st)), 105, 258, TH.green, 0.5);
        S.bar(24, 270, 162, 5, rezervOku(st) / AYAR.rezervBaslangic, 0x7dff9e, 0x0f8a3a);
    }
    else
    {
        S.text("Kullan\u0131m: " + SS + "a" + (num(st, "hs_st_patlama", 0) + num(st, "hs_st_ates", 0) + num(st, "hs_st_isin", 0)), 105, 250, TH.dim, 0.5);
        S.text("Toplam hasar: " + SS + "c" + Math.floor(num(st, "hs_st_hasar", 0)), 105, 263, TH.dim, 0.5);
    }

    S.text(acik ? "Aura: -" + AYAR.auraBakim + "/sn" : "Dolum: +" + AYAR.yenilenme + "/sn", 105, 284, TH.faint, 0.5);
    S.text(ayar.lore ? "Lore modu: rezerv geri dolmaz" : "Ayarlardan lore modu a\u00e7\u0131labilir", 105, 298, TH.faint, 0.5);
```
