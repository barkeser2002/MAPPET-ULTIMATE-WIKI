# doom.js — donguHepsiDur() (satır 596)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function donguHepsiDur(p, r)
{
    if (!r.sesler) return;

    for (var ad in r.sesler)
    {
        if (r.sesler.hasOwnProperty(ad)) donguDur(p, r, ad, 4);
    }

    r.sesler = {};
}
```
