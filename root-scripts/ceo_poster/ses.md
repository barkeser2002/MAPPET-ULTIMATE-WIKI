# ceo_poster.js — ses() (satır 95)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(pl, id, vol, pitch)
{
    try { var q = pl.getPosition(); pl.getWorld().playSound(id, q.x, q.y, q.z, vol, pitch); } catch (e) {}
}
```
