# Test (2).js — isOwnerPlayer() (satır 714)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function isOwnerPlayer(p) {
    return p !== null && p !== undefined && p.isPlayer && p.isPlayer() && p.getName() === OWNER;
}
```
