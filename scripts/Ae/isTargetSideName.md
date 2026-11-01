# Ae.js — isTargetSideName() (satır 397)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function isTargetSideName(name, state)
{
    return state && (name === state.targetName || isEnemyName(name, state));
}
```
