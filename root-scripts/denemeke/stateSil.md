# denemeke.js — stateSil() (satır 143)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

```javascript
function stateSil(states, isim) {
    try { states.reset(isim); return; } catch (e1) {}
    try { states.remove(isim); return; } catch (e2) {}
    try { states.delete(isim); return; } catch (e3) {}
    try { states.unset(isim); return; } catch (e4) {}
    try { states.setBoolean(isim, false); } catch (e5) {}
}
```
