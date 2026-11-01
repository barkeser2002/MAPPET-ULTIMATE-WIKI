# KlonlanmaLal.js — getMcEntity() (satır 672)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function getMcEntity(entity) {
    try { return entity.getMinecraftEntity(); } catch (e) {}
    return null;
}
```
