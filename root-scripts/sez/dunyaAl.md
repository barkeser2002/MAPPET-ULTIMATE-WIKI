# sez.js — dunyaAl() (satır 77)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function dunyaAl(c, p) {
    try { if (p && typeof p.getWorld === "function") { var pw = p.getWorld(); if (pw) return pw; } } catch (e1) {}
    try { if (c && typeof c.getWorld === "function") { var cw = c.getWorld(); if (cw) return cw; } } catch (e2) {}
    return null;
}
```
