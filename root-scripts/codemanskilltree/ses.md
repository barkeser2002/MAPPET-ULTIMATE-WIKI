# codemanskilltree.js — ses() (satır 303)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(p, ad, pitch) {
    if (!CFG.sesler) return;
    try { var o = p.getPosition(); p.playSound(ad, o.x, o.y, o.z, 0.7, pitch || 1.0); } catch (e) {}
}
```
