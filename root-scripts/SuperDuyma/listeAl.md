# SuperDuyma.js — listeAl() (satır 155)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
function listeAl(l, i) {
    try { if (typeof l.get === "function") return l.get(i); } catch (e) {}
    return l[i];
}
```
