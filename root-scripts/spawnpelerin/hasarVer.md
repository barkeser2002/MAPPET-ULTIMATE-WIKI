# spawnpelerin.js — hasarVer() (satır 261)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function hasarVer(p, e, miktar, ayar)
{
    var d = miktar;

    if (!ayar.lethal)
    {
        var hp = 20;

        try { hp = Number(e.getHp()); } catch (err) { }

        d = Math.min(d, Math.max(0, hp - 1));
    }

    if (d <= 0) return 0;

    try { e.damageAs(p, d); return d; } catch (e1) { }

    try { e.damage(d); return d; } catch (e2) { }

    return 0;
}
```
