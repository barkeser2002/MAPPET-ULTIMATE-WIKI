# asdasdasdad.js — ses() (satır 216)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(c, h, ad, vol, pit, dx, dz) {
    try {
        var po = h.getPosition();
        dunya(c, h).playSound("minecraft:" + ad, po.x + (dx || 0), po.y, po.z + (dz || 0), vol, pit);
    } catch (err) {}
}
```
