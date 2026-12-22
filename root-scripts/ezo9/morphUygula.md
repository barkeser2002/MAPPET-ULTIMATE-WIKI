# ezo9.js — morphUygula() (satır 402)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(ent, snbt) {
    if (!ent || !snbt) return false;
    try { ent.setMorph(mappet.createMorph(snbt)); return true; } catch (e) { return false; }
}
```
