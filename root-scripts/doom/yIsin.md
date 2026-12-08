# doom.js — yIsin() (satır 3230)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yIsin(c, p, r, y, asagi)
{
    if (!asagi || r.isin)
    {
        isinBitir(p, r);

        return;
    }

    if (!hazir(p, r, y)) return;

    harca(r, y.tur, y.bedel);
    r.isin = true;
    r.isinT = r.t;

    var el = elKonum(p, 0);

    ses(p.getWorld(), "entity.enderdragon.growl", el, 0.5, 1.7);
    ses(p.getWorld(), "entity.guardian.attack", el, 1.0, 0.6);
}
```
