# asdasdasdad.js — hataGoster() (satır 60)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer2, err) {
    try { c.getSubject().send("§c[Kâbus Paneli hatası @" + yer2 + "] §f" + String(err && err.message ? err.message : err)); }
    catch (e2) {}
}
```
