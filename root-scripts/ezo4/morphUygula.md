# ezo4.js — morphUygula() (satır 312)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(ent, snbt) {
    if (!ent || !snbt) return false;
    try { ent.setMorph(mappet.createMorph(snbt)); return true; } catch (e) { return false; }
}
```
