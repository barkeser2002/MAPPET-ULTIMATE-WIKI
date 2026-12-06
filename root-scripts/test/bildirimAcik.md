# test.js — bildirimAcik() (satır 423)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function bildirimAcik(p) {
    try { return ayarlarAl(p).bildirim !== false; } catch (e) { return true; }
}
```
