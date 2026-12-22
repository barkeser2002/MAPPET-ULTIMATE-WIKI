# sonsuzlukeldiveni.js — eldivenCiz() (satır 1281)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](eldivenCiz-2.md)

```javascript
// ---- eldiven \u00e7izimi (altın plakalar, 4 parmak, ba\u015fparmak, 6 ta\u015f yuvas\u0131)
function eldivenCiz(S, ox, oy, durum)
{
    var i;
    var hepsi = durum[0] && durum[1] && durum[2] && durum[3] && durum[4] && durum[5];
    var altin1 = 0xf6d467, altin2 = 0xb8860b, koyu = 0x5e3f00;

    // hepsi tak\u0131l\u0131ysa alt\u0131n hare
    if (hepsi)
    {
        S.circle(ox + 75, oy + 100, 92, TH.gold, 0x10);
        S.circle(ox + 75, oy + 100, 74, TH.gold, 0x18);
        S.circle(ox + 75, oy + 100, 56, TH.light, 0x1a);

        for (i = 0; i < 16; i++)
        {
            var an = i * Math.PI / 8;

            S.rect(ox + 75 + Math.round(Math.cos(an) * 100), oy + 100 + Math.round(Math.sin(an) * 100), 3, 3, TH.light, 0xc0);
        }
    }

    // bilek manşeti
    S.rect(ox + 41, oy + 134, 68, 34, koyu);
    S.grad(ox + 43, oy + 136, 64, 30, altin1, altin2);
    S.rect(ox + 43, oy + 150, 64, 2, koyu, 0x80);
    S.circle(ox + 52, oy + 143, 3, koyu, 0xff);
    S.circle(ox + 98, oy + 143, 3, koyu, 0xff);
    S.circle(ox + 52, oy + 159, 3, koyu, 0xff);
    S.circle(ox + 98, oy + 159, 3, koyu, 0xff);

    // avu\u00e7 / el s\u0131rt\u0131
    S.rect(ox + 29, oy + 76, 92, 62, koyu);
    S.grad(ox + 31, oy + 78, 88, 58, altin1, altin2);
    S.rect(ox + 31, oy + 78, 88, 4, 0xffffff, 0x50);

    // parmaklar
    var px = [31, 50, 69, 88], ph = [46, 56, 52, 40];

    for (i = 0; i < 4; i++)
    {
        S.rect(ox + px[i] - 1, oy + 78 - ph[i], 20, ph[i] + 4, koyu);
        S.grad(ox + px[i], oy + 79 - ph[i], 18, ph[i] + 2, altin1, altin2);
        S.rect(ox + px[i] + 2, oy + 80 - ph[i], 3, ph[i], 0xffffff, 0x40);
```
