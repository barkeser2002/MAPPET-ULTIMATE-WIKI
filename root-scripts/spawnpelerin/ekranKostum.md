# spawnpelerin.js — ekranKostum() (satır 1643)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranKostum-2.md)

```javascript
function ekranKostum(S, c, p, st, ayar, acik, now)
{
    var i;
    var enerji = enerjiOku(st);
    var frac = enerji / AYAR.enerjiMax;

    // ---- sol: Spawn
    S.card(10, 64, 190, 252, TH.red);

    for (i = 0; i < 24; i++) S.rect(16 + ((i * 53 + 9) % 178), 68 + ((i * 29 + 5) % 230), 1, 1, 0xffffff, 0x20 + (i % 4) * 0x10);

    S.text(SS + "lLEETHA \u2022 " + FORM[ayar.form].kisa.toUpperCase(), 105, 70, TH.red, 0.5);
    S.spawn(105, 108, ayar.form, acik, 0);

    S.button("do:kostum", acik ? "Kost\u00fcm\u00fc Da\u011f\u0131t" : "Leetha'y\u0131 \u00c7a\u011f\u0131r", 20, 262, 170, 20, acik ? "ghost" : "primary", "Kost\u00fcm\u00fc ortaya \u00e7\u0131kar / ekle");
    S.text("Kullan\u0131m: " + SS + "c" + (num(st, "lt_st_0", 0) + num(st, "lt_st_1", 0) + num(st, "lt_st_2", 0) + num(st, "lt_st_3", 0)) + SS + "7   Hasar: " + SS + "c" + Math.floor(num(st, "lt_st_hasar", 0)), 105, 290, TH.dim, 0.5);
    S.text(acik ? "Kost\u00fcm a\u00e7\u0131k: -" + AYAR.kostumBakim + "/sn" : "Dolum: +" + AYAR.yenilenme + "/sn", 105, 302, TH.faint, 0.5);

    // ---- sa\u011f \u00fcst: enerji
    S.card(210, 64, 260, 40, TH.green);
    S.text("NEKROPLAZMA", 222, 70, TH.dim, 0);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 458, 70, frac > 0.25 ? TH.green : TH.orange, 1);
    S.bar(222, 84, 236, 11, frac, frac > 0.25 ? 0x7dff9e : 0xff9a5c, frac > 0.25 ? 0x0f8a3a : 0xb3321a);

    for (i = 1; i < 10; i++) S.rect(222 + Math.round(i * 23.6), 85, 1, 9, 0x000000, 0x90);
```
