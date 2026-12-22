# spatial_interference.js — dongaCalisiyor() (satır 793)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongaCalisiyor()
{
    var hb = Number(mappet.get(HB_KEY));

    return !isNaN(hb) && hb > 0 && simdi() - hb < 3000;
}
```
