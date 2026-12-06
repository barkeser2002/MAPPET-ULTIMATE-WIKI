# doom.js — ses() (satır 332)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(w, isim, q, siddet, perde)
{
    if (!CFG.ses) return;

    try { w.playSound(isim, q.x, q.y, q.z, siddet, perde); } catch (err) {}
}
```
