# simbiyotkubbe.js — efektler() (satır 600)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektler(p, ayar)
{
    var s = [0, 0, 1, 2, 3][ayar.cold];

    efektVer(p, "slowness", 60, s);
    if (ayar.cold >= 2) efektVer(p, "mining_fatigue", 60, Math.max(0, s - 1));
    if (ayar.cold >= 3) efektVer(p, "weakness", 60, s - 2);
    if (ayar.dark >= 3) efektVer(p, "blindness", 60, 0);
}
```
