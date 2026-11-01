# Ae.js — getLookedBondTarget() (satır 686)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function getLookedBondTarget(owner, range)
{
    if (!range) range = RAY_RANGE;

    var target = getRayEntity(owner, range);
    if (!target || !target.isPlayer || !target.isPlayer()) return null;
    if (isSamePlayer(target, owner)) return null;
    if (!sameDimension(owner, target)) return null;

    return target;
}
```
