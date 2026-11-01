# ezoic_radyasyon.js — isEzoic() (satır 66)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function isEzoic(entity) {
    try { return entity.getName() === EZOIC_NAME; } catch (e) { return false; }
}
```
