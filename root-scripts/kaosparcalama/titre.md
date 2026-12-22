# kaosparcalama.js — titre() (satır 732)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// kavrama/kopmada hedef titrer
function titre(h, rec, g)
{
    try { h.lockRotation(rec.yaw + rnd(-g, g), rnd(-g, g) * 0.5, rec.yaw + rnd(-g, g)); } catch (err) { }
}
```
