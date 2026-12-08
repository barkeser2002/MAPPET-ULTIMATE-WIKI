# doom.js — botSil() (satır 2718)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function botSil(w, b, efekt)
{
    try
    {
        if (efekt && w)
        {
            var q = govde(b.e);

            kure(w, RENK.gri, q, 0.7, 10);
            par(w, "largesmoke", q.x, q.y, q.z, 8, 0.25, 0.5, 0.25, 0.02);
            ses(w, "entity.item.break", q, 0.6, 0.6);
        }
    }
    catch (err) {}

    try { b.e.remove(); } catch (e2) {}
}
```
