# IstanbulBeyefendisi.js — durumSec() (satır 833)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumSec(g, d)
{
    var v = d.vs;

    if (g.su && !g.ucuyor) return v > 0.03 ? "yuz" : "bekle";

    if (g.ucuyor)
    {
        if (d.ucusSure < KALKIS_TICK) return "kalkis";
        if (d.vy < -DALIS_ESIK) return "dalis";
        if (d.vy > YUKSELIS_ESIK && v < HIZLI_ESIK) return "yukselis";
        if (v >= HIZLI_ESIK || g.kos) return "hizli";
        if (v < HOVER_ESIK && Math.abs(d.vy) < 0.1) return "hover";

        return "ucus";
    }

    if (!g.yerde) return d.vy < -DALIS_ESIK ? "dalis" : (d.vy > 0.03 ? "ziplama" : "dusme");
    if (d.slamKalan > 0) return "slam";
    if (d.inisKalan > 0) return "inis";

    if (g.egil) return v > 0.02 ? "egil_yuru" : "egil";
    if (v < 0.015) return "bekle";
    if (g.kos || v > KOSU_ESIK) return "kosu";

    return "yuru";
}
```
