# PhantomDesync.js — ses() (satır 30)

[← PhantomDesync.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(w, isim, x, y, z, siddet, perde)
{
    try { w.playSound("minecraft:" + isim, x, y, z, siddet, perde); } catch (e) {}
}
```
