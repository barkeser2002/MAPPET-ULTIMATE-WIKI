# amasyalienerjiisini.js — gecerliHedef() (satır 833)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecerliHedef(p, e)
{
    if (e === null || e === undefined || e.isSame(p)) return false;

    try { if (!e.isLivingBase()) return false; } catch (err) { return false; }

    if (e.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(e.getName())) >= 0) return false;

        try { var gm = e.getGameMode(); if (gm === 1 || gm === 3) return false; } catch (e3) { }
    }

    return true;
}
```
