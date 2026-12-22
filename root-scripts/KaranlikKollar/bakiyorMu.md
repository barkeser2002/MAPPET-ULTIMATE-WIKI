# KaranlikKollar.js — bakiyorMu() (satır 496)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bakışım tam bu varlığa denk geliyor mu?
function bakiyorMu(p, e)
{
    try
    {
        var ray = p.rayTrace(HIT_MENZIL);

        return !!(ray && ray.isEntity() && ray.getEntity().isSame(e));
    }
    catch (err)
    {
        return false;
    }
}
```
