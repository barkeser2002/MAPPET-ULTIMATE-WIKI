# spawnpelerin.js — kostumGorseli() (satır 689)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function kostumGorseli(p, w, tt, ayar, st)
{
    var g = govdeKonum(p);
    var look = p.getLook();
    var n = [0, 4, 6, 9][ayar.fx];
    var i;

    // beden etraf\u0131nda d\u00f6nen simbiyot iplikleri
    for (i = 0; i < n; i++)
    {
        var f = (i / n + tt * 0.02) % 1;
        var a = tt * 0.14 + f * 11 + i;
        var rr = 0.42 + Math.sin(tt * 0.1 + i) * 0.06;

        toz(w, g.x + Math.cos(a) * rr, g.y + f * 1.9, g.z + Math.sin(a) * rr, i % 3 === 0 ? KIRMIZI : KARA);
    }

    // g\u00f6\u011f\u00fcs: k\u0131rm\u0131z\u0131 nekroplazma kalbi
    if (tt % 4 === 0) toz(w, g.x + g.f[0] * 0.3, g.y + 1.25, g.z + g.f[2] * 0.3, i % 2 ? KIRMIZI : YESIL);

    // ye\u015fil g\u00f6zler
    if (ayar.gozler)
    {
        var eh = Number(p.getEyeHeight());

        toz(w, g.x + Number(look.x) * 0.28 + g.r[0] * 0.13, g.y + eh, g.z + Number(look.z) * 0.28 + g.r[2] * 0.13, YESIL);
        toz(w, g.x + Number(look.x) * 0.28 - g.r[0] * 0.13, g.y + eh, g.z + Number(look.z) * 0.28 - g.r[2] * 0.13, YESIL);
    }

    // forma \u00f6zg\u00fc g\u00f6rsel
    if (ayar.form === 0) zincirGorseli(w, g, tt, ayar);
    else if (ayar.form === 1) dikenGorseli(w, g, tt, ayar);
    else if (ayar.form === 2) kanatGorseli(w, g, tt, ayar, st);
    else silahGorseli(w, g, look, tt, ayar);

    // pelerin (kanat de\u011filse)
    if (ayar.pelerin && ayar.form !== 2) pelerinGorseli(w, g, tt, ayar);

    // \u015fekil de\u011fi\u015ftirme an\u0131 par\u0131lt\u0131s\u0131
    var ft = tt - num(st, "lt_ftt", -100);

    if (ft >= 0 && ft < 14)
    {
        for (i = 0; i < 6; i++) toz(w, g.x + rnd(-0.7, 0.7), g.y + rnd(0, 2.1), g.z + rnd(-0.7, 0.7), YESIL);
    }
}
```
