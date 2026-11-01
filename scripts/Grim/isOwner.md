# Grim.js — isOwner() (satır 719)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOwner(p) {
    return p && p.isPlayer && p.isPlayer() && lower(p.getName()) === lower(OWNER);
}
```
