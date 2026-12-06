# doom.js — bekle() (satır 529)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function bekle(r, y, tick)
{
    r.cd[y.id] = r.t + (tick === undefined ? y.bekleme : tick);
}
```
