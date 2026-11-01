# ezoic_viltrumite.js — isEzoic() (satır 51)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

```javascript
function isEzoic(entity) {
    try { return entity.getName() === EZOIC_NAME; } catch (e) { return false; }
}
```
