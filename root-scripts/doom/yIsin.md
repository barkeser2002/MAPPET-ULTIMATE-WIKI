# doom.js — yIsin() (satır 5179)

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

    efekt(p.getWorld(), "isin_bas", el);
    dongu(p, r, "isin_dongu", 0.6);
}
```
