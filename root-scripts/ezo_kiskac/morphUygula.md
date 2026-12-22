# ezo_kiskac.js — morphUygula() (satır 365)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(p, snbt) {
    if (!p || !snbt) return false;
    try { p.setMorph(mappet.createMorph(snbt)); return true; } catch (e) { return false; }
}
```
