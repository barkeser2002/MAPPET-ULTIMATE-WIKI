# spatial_interference.js — bulanti() (satır 605)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function bulanti(p, saniye)
{
    try
    {
        var pt = mappet.getPotion("nausea");

        if (pt) p.applyPotion(pt, Math.round(saniye * 20), 0, false);
    }
    catch (err) {}
}
```
