# simbiyotkubbe.js — muafMi() (satır 187)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function muafMi(p, st)
{
    var ad = lc(p.getName());

    if (ad === lc(str(st, "kb.owner"))) return true;
    if (AYAR.muaf.indexOf(ad) >= 0) return true;

    if (AYAR.yaraticiMuaf)
    {
        try { var gm = p.getGameMode(); if (gm === 1 || gm === 3) return true; } catch (err) { }
    }

    return false;
}
```
