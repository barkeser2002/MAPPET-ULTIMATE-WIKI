# spawnpelerin.js — gecerli() (satır 242)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecerli(p, e)
{
    if (e === null || e === undefined || e.isSame(p)) return false;

    try { if (!e.isLivingBase()) return false; } catch (err) { return false; }

    if (e.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(e.getName())) >= 0) return false;

        if (!AYAR.yaratici)
        {
            try { var gm = e.getGameMode(); if (gm === 1 || gm === 3) return false; } catch (e2) { }
        }
    }

    return true;
}
```
