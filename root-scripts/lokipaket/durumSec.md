# lokipaket.js — durumSec() (satır 735)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumSec(g, d)
{
    var v = d.vs;

    if (g.ucuyor)
    {
        if (v < HOVER_ESIK && Math.abs(d.vy) < HOVER_DIKEY) return "hover";
        if (v < YAVAS_ESIK) return "yavasucus";

        return "ucus";
    }

    // Havada (ziplama / dusme) ve suda: animasyon yok
    if (!g.yerde || g.su) return "bekle";

    if (d.inisKalan > 0) return "inis";
    if (d.selamKalan > 0) return "selam";

    if (v < 0.015) return "bekle";
    if (g.kos || v > KOSU_ESIK) return "kosu";

    return "yuru";
}
```
