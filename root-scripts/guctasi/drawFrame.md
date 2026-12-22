# guctasi.js — drawFrame() (satır 1167)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawFrame(g, X, energy)
{
    var cf = X.cf;
    var i;

    g.shadow(4, 4, PW - 8, PH - 8, C(0xb0, 0x000000), C(0x00, 0x000000), 14);
    g.gradient(0, 0, PW, PH, C(0xfa, 0x120a1e), C(0xfa, 0x08040f));

    for (i = 48; i < PH - 30; i += 6) g.rect(8, i, PW - 16, 1, C(0x0c, 0xffffff));

    g.gradient(0, 0, PW, 44, C(0xff, 0x5a1a8c), C(0xff, 0x120a1e));
    g.rect(0, 44, PW, 1, C(0xff, GOLD));
    g.rect(0, 45, PW, 1, C(0x50, GOLD));
    g.shadow(0, 40, PW, 8, C(0x50, ACC), C(0x00, ACC), 6);
    g.rect(0, 0, 3, PH, C(0xff, ACC));
    g.rect(PW - 3, 0, 3, PH, C(0x80, ACC));

    g.rect(6, 6, 12, 2, C(0xff, GOLD)); g.rect(6, 6, 2, 12, C(0xff, GOLD));
    g.rect(PW - 18, 6, 12, 2, C(0xff, GOLD)); g.rect(PW - 8, 6, 2, 12, C(0xff, GOLD));
    g.rect(6, PH - 8, 12, 2, C(0xff, GOLD)); g.rect(6, PH - 18, 2, 12, C(0xff, GOLD));
    g.rect(PW - 18, PH - 8, 12, 2, C(0xff, GOLD)); g.rect(PW - 8, PH - 18, 2, 12, C(0xff, GOLD));

    g.shadow(10, 6, 34, 34, C(0x90, ACC), C(0x00, ACC), 8);
    drawIcon(g, "gem", 14, 8, 4, ACC);

    T(g, "G\u00dc\u00c7 TA\u015eI", 54, 9, 0xffffff, 0);
    T(g, "G\u00dc\u00c7 TA\u015eI", 55, 9, 0xffffff, 0);
    T(g, "Thanos'un Mor Ta\u015f\u0131  \u2022  evrenin ham g\u00fcc\u00fc", 54, 23, 0xd9a6e8, 0);
    T(g, X.name, 54, 33, 0x8a6a9a, 0);

    T(g, "G\u00dc\u00c7 ENERJ\u0130S\u0130", PW - 220, 8, 0xe1bee7, 0);
    T(g, cf.enerji ? energy + " / " + cf.maxEn : "SINIRSIZ", PW - 12, 8, GOLD, 1);
    segBar(g, PW - 220, 20, 208, 10, 26, cf.enerji ? energy / cf.maxEn : 1, energy < 20 && cf.enerji ? 0xff7043 : ACC);
    T(g, "+" + cf.regen + "/sn yenilenir  \u2022  hasar x" + (cf.dmgX / 100), PW - 12, 33, 0x8a6a9a, 1);

    g.rect(12, PH - 30, PW - 24, 1, C(0x40, 0xffffff));
}
```
