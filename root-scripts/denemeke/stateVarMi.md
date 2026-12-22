# denemeke.js — stateVarMi() (satır 132)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

```javascript
function stateVarMi(states, isim) {
    try { return states.has(isim); } catch (e1) {}
    return false;
}
```
