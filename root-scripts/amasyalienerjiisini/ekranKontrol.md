# amasyalienerjiisini.js — ekranKontrol() (satır 1327)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranKontrol-2.md)

```javascript
function ekranKontrol(S, c, p, st, ayar, mk, enerji, ks, kalanSk, tt)
{
    var izin = kullanabilirMi(p);

    // sol: radar
    S.card(12, 64, 200, 206, TH.cyan);
    S.text("HEDEF RADARI", 112, 70, TH.dim, 0.5);
    radar(S, 112, 172, 78, p, st, mk, ayar, tt);

    S.text("Menzil " + ayar.rng + " blok  \u2022  " + mk.length + "/" + AYAR.maxIsaret + " hedef", 112, 254, TH.dim, 0.5);

    S.text("I\u015f\u0131n: " + SS + "b" + num(st, "eb_st_beams", 0) + SS + "7   Hasar: " + SS + "c" + Math.floor(num(st, "eb_st_dmg", 0)) + SS + "7   K\u0131r\u0131lan kalkan: " + SS + "e" + num(st, "eb_st_brk", 0), 112, 278, TH.dim, 0.5);
    S.text("\u0130\u015faret: bak + sa\u011f t\u0131k  \u2022  Ate\u015f: sol t\u0131k", 112, 291, TH.faint, 0.5);

    // sa\u011f \u00fcst: enerji
    S.card(224, 64, 224, 38, TH.cyan);
    S.text("ENERJ\u0130", 236, 70, TH.dim, 0);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 438, 70, TH.cyan, 1);
    S.bar(236, 83, 200, 10, enerji / AYAR.enerjiMax, enerji > 30 ? 0x6df0ff : 0xff8a5c, enerji > 30 ? 0x0a88b8 : 0xb3321a);

    // kalkan
    var kcol = ks === 1 ? TH.cyan : (ks === 2 ? TH.red : TH.dim);

    S.card(224, 108, 224, 42, kcol);
    S.text("ENERJ\u0130 KALKANI", 236, 114, TH.dim, 0);
    S.text(ks === 1 ? Math.round(num(st, "eb_sp", 0)) + "%" : (ks === 2 ? "K\u0130R\u0130K \u2022 " + kalanSk + " sn" : "kapal\u0131"), 438, 114, kcol, 1);
    S.bar(236, 128, 124, 10, ks === 1 ? num(st, "eb_sp", 0) / AYAR.kalkanHavuz : 0, 0x6df0ff, 0x1c5fd6);
    S.button("ac:shield", ks === 1 ? "Kapat" : "A\u00e7", 366, 124, 72, 18, ks === 1 ? "danger" : "success", izin ? "Kalkan: " + AYAR.kalkanMaliyet + " enerji" : "", !izin || ks === 2);
```
