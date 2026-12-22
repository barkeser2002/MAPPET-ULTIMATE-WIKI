# KaranlikKollar.js — konidemi() (satır 511)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Varlık bakış konisinin içinde ve menzilde mi? (tam nişan almasan da vuruş sayılsın)
function konidemi(p, e)
{
    try
    {
        var pp = p.getPosition();
        var ep = e.getPosition();
        var look = p.getLook();
        var dx = ep.x - pp.x;
        var dy = (ep.y + e.getHeight() / 2) - (pp.y + p.getEyeHeight());
        var dz = ep.z - pp.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (d > HIT_MENZIL + 1) return false;
        if (d < 0.01) return true;

        return (dx * look.x + dy * look.y + dz * look.z) / d >= VURUS_KONI;
    }
    catch (err)
    {
        return false;
    }
}
```
