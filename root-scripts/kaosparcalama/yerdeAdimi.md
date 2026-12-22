# kaosparcalama.js — yerdeAdimi() (satır 917)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  YERDE ADIMI
// ---------------------------------------------------------------------
function yerdeAdimi(c, p, h, w, rec, now, tt)
{
    // etkileri s\u00fcrd\u00fcr (yap\u0131\u015f\u0131k kal)
    if (tt % 10 === 0)
    {
        efektVer(h, "slowness", 40, 10);
        efektVer(h, "weakness", 40, 10);
        efektVer(h, "mining_fatigue", 40, 10);

        if (h.isPlayer()) efektVer(h, "jump_boost", 40, 128);
        if (rec.gizle) efektVer(h, "invisibility", 40, 0);
    }

    // s\u00fcre doldu mu?
    if (rec.son === 0 && rec.tut > 0 && now - rec.pt > rec.tut * 1000) toparla(rec, now);
}
```
