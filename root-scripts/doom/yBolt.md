# doom.js — yBolt() (satır 2917)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yBolt(c, p, r, y, asagi)
{
    // Tus birakildi ya da ("toggle" yoksa) ikinci kez basildi: dur
    if (!asagi || r.bolt)
    {
        if (r.bolt) bekle(r, y, 6);

        r.bolt = false;

        return;
    }

    if (!hazir(p, r, y)) return;

    r.bolt = true;
    r.boltT = 0;
}
```
