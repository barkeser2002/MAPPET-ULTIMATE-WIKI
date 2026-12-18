# doom.js — yBlast() (satır 2861)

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
    if (!dongu(p, r, "blast_sarj", 0.8, false)) ses(p.getWorld(), "block.portal.trigger", elKonum(p, 1), 0.25, 2.0);
}
```
