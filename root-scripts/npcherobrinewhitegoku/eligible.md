# npcherobrinewhitegoku.js — eligible() (satır 774)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function eligible(owner, target) {
    return validCombatPlayer(owner, target) && gap(position(owner), position(target)) <= 2500;
}
```
