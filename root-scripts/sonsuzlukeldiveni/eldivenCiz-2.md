# sonsuzlukeldiveni.js — eldivenCiz() (satır 1281)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eldivenCiz.md)

```javascript
        // boğum \u00e7izgileri + u\u00e7 plaka
        S.rect(ox + px[i], oy + 79 - Math.round(ph[i] * 0.4), 18, 2, koyu, 0xa0);
        S.rect(ox + px[i], oy + 79 - Math.round(ph[i] * 0.75), 18, 2, koyu, 0xa0);
        S.rect(ox + px[i] + 3, oy + 78 - ph[i], 12, 3, 0xffffff, 0x60);
    }

    // ba\u015fparmak (basamakl\u0131 \u00e7apraz)
    var th = [[111, 112, 14, 24], [121, 102, 14, 18], [129, 90, 14, 16], [137, 78, 13, 16], [143, 66, 11, 14]];

    for (i = 0; i < th.length; i++)
    {
        S.rect(ox + th[i][0] - 1, oy + th[i][1] - 1, th[i][2] + 2, th[i][3] + 2, koyu);
        S.grad(ox + th[i][0], oy + th[i][1], th[i][2], th[i][3], altin1, altin2);
    }

    // ba\u011f plakas\u0131 (avu\u00e7 \u00fcst\u00fc \u00e7izgisi)
    S.rect(ox + 31, oy + 98, 88, 3, koyu, 0xa0);
    S.rect(ox + 31, oy + 122, 88, 2, koyu, 0x80);

    // ta\u015f yuvalar\u0131: 4 boğum + ba\u015fparmak + el s\u0131rt\u0131 (b\u00fcy\u00fck = G\u00fc\u00e7 Ta\u015f\u0131)
    var yer = [[40, 88], [59, 88], [78, 88], [97, 88], [75, 112], [133, 108]];
    var sira = [0, 1, 2, 3, 4, 5];   // zihin, zaman, uzay, ger\u00e7ek, g\u00fc\u00e7, ruh -> yuvalar

    for (i = 0; i < 6; i++)
    {
        var r = (i === 4) ? 9 : 6;

        S.tas(ox + yer[sira[i]][0], oy + yer[sira[i]][1], r, TASLAR[i].renk, durum[i]);
    }
}
```
