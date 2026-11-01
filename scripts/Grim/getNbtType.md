# Grim.js — getNbtType() (satır 545)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNbtType(raw) {
    if (!raw) return -1;
    try { return Number(raw.func_74732_a()); } catch (e1) {}
    try { return Number(raw.getId()); } catch (e2) {}
    return -1;
}
```
