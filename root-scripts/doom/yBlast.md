# doom.js — yBlast() (satır 1989)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yBlast(c, p, r, y, asagi)
{
    if (!asagi)
    {
        blastBirak(p, r);

        return;
    }

    // Tus birakma bilgisi gelmeyen tetikleyicilerde ikinci cagri firlatir
    if (r.blast)
    {
        blastBirak(p, r);

        return;
    }

    if (!hazir(p, r, y)) return;

    harca(r, y.tur, y.bedel);
    r.blast = { t0: r.t };
    ses(p.getWorld(), "block.portal.trigger", elKonum(p, 1), 0.25, 2.0);
}
```
