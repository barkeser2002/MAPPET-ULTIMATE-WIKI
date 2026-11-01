# kalkan.js — isOMNI() (satır 18)

[← kalkan.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOMNI(entity) {
    try { return entity.getName() === OMNI_NAME; } catch (e) { return false; }
}
```
