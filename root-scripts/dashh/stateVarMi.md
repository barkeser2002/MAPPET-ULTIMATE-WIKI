# dashh.js — stateVarMi() (satır 178)

[← dashh.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// STATE YARDIMCILARI (surumler arasi farkli metod isimlerini dener)
// ============================================================================
function stateVarMi(states, isim) {
    try { return states.has(isim); } catch (e1) {}
    return false;
}
```
