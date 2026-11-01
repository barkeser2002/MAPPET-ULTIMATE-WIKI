# kalkan.js — isEzoic() (satır 14)

[← kalkan.js](index.md) · [← Master](../../wiki.md)

```javascript
function isEzoic(entity) {
    try { return entity.getName() === EZOIC_NAME; } catch (e) { return false; }
}
```
