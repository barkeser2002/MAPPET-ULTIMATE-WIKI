# zihintasi.js — yanilAdim() (satır 1004)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yanilAdim(p, h, w, rec, ayar, tt)
{
    var tp = h.getPosition();

    if (tt % 20 === 0) { efektVer(h, "nausea", 100, 0); }
    if (tt % 40 === 0) efektVer(h, "blindness", 24, 0);

    // sahte sesler + g\u00f6lgeler (sadece hedef i\u00e7in)
    if (tt % 14 === 0 && Math.random() < 0.7)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(3, 8);
        var x = tp.x + Math.cos(a) * r, z = tp.z + Math.sin(a) * r;
        var s = YANIL_SES[Math.floor(Math.random() * YANIL_SES.length)];

        try { if (h.isPlayer()) h.playSound(s, x, tp.y, z, 0.8, rnd(0.6, 1.3)); } catch (err) { }

        par(w, "smoke", x, tp.y + 0.5, z, 6, 0.3, 0.8, 0.3, 0.02);

        if (Math.random() < 0.3) par(w, "explode", x, tp.y + 1, z, 1, 0, 0, 0, 0.0);
    }

    if (tt % 6 === 0) par(w, "witchMagic", tp.x, tp.y + 1.2, tp.z, 6, 0.6, 0.8, 0.6, 0.1);
    if (ayar.fx >= 2 && tt % 8 === 0) toz(w, tp.x + rnd(-0.6, 0.6), tp.y + 2.1, tp.z + rnd(-0.6, 0.6), ALTIN);
}
```
