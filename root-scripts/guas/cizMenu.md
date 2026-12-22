# guas.js — cizMenu() (satır 467)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cizMenu-2.md)

```javascript
function cizMenu(panel) {
    panel.rect(0, 0, MW, MH, 0xff07090d);
    panel.gradient(0, 0, MW, MH, 0xff101b2b, 0xff07090d);

    panel.rect(0, 0, MW, 3, 0xff6689ad);
    panel.rect(0, MH - 3, MW, 3, 0xff6689ad);
    panel.rect(0, 0, 3, MH, 0xff6689ad);
    panel.rect(MW - 3, 0, 3, MH, 0xff6689ad);

    var cr = [
        [6, 6],
        [MW - 12, 6],
        [6, MH - 12],
        [MW - 12, MH - 12]
    ];

    for (var i = 0; i < cr.length; i++) {
        panel.rect(cr[i][0], cr[i][1], 6, 6, 0xffc5d5e5);
        panel.rect(cr[i][0] + 1, cr[i][1] + 1, 4, 4, 0xff35485c);
    }

    panel.rect(4, 4, MW - 8, 58, 0xff0b1420);
    panel.gradient(4, 4, MW - 8, 58, 0xff192c42, 0xff0b1420);
    panel.rect(4, 62, MW - 8, 2, 0xff42baff);

    panel.text("S  U  P  E  R  M  A  N", MW / 2, 10, 0xff63c5ff, 0.5, 0.0);
    panel.text("KRYPTON'UN SON OGLU", MW / 2, 27, 0xffd5e5f5, 0.5, 0.0);
    panel.text("Guclerini sec ve kontrol et", MW / 2, 44, 0xff6f8ba8, 0.5, 0.0);

    for (var k = 0; k < 3; k++) {
        panel.rect(COL_X[k], 70, COL_W, 22, KAT_ARKA[k]);
        panel.rect(COL_X[k], 70, COL_W, 2, KAT_RENK[k]);
        panel.rect(COL_X[k], 90, COL_W, 2, 0xff26384b);
        panel.text(
            KAT_ADI[k],
            COL_X[k] + COL_W / 2,
            77,
            KAT_RENK[k],
            0.5,
            0.0
        );
    }

    for (var g = 0; g < GUCLER.length; g++) {
        var r = butonRect(g);
        var kat = GUCLER[g].kat;
        var renk = KAT_RENK[kat];
        var aktifMi = GUC_DURUM.guc === g;
```
