# test.js — sunucuHazirla() (satır 322)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function sunucuHazirla(c) {
    try { SUNUCU = c.getServer().getStates(); } catch (e) { SUNUCU = null; }
}
```
