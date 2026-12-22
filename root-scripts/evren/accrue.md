# evren.js — accrue() (satır 527)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// birikmiş geliri hazineye ekler (haritayı dışarıdan alabilir)
function accrue(c, f, map)
{
    var t = now();
    var hours = Math.min(CFG.INCOME_CAP_HOURS, (t - f.t) / 3600000);

    if (hours > 0.001)
    {
        f.gp += incomeOf(f, map || mapState(c)) * hours;
        f.t = t;
        facPut(c, f);
    }

    return f;
}
```
