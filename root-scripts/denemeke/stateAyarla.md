# denemeke.js — stateAyarla() (satır 137)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

```javascript
function stateAyarla(states, isim, deger) {
    try { states.setBoolean(isim, deger); return; } catch (e1) {}
    try { states.set(isim, deger); return; } catch (e2) {}
    try { states.setNumber(isim, deger ? 1 : 0); } catch (e3) {}
}
```
