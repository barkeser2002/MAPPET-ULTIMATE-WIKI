# enerjikalkanibypolat.js — planla() (satır 91)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function planla(c, ad) {
    if (ad == "") return false;
    try { c.scheduleScript(ad, "kalkanTick", 1); return true; } catch (e) {}
    return false;
}
```
