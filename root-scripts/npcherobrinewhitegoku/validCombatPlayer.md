# npcherobrinewhitegoku.js — validCombatPlayer() (satır 767)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function validCombatPlayer(owner, target) {
    if (!target || !target.isPlayer() || target.isSame(owner) || target.getHp() <= 0 ||
        Number(owner.getDimension()) !== Number(target.getDimension())) return false;
    var mode = Number(target.getGameMode());
    return mode === 0 || mode === 2;
}
```
