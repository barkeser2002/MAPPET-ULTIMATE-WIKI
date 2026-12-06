# test.js — bildir() (satır 432)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function bildir(p, s) {
    toast(p, s);
    if (bildirimAcik(p)) {
        try { p.send("§b[EzoicOS] §f" + String(s)); } catch (e) {}
    }
}
```
