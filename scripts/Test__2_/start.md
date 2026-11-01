# Test (2).js — start() (satır 57)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function start(c) {
    var p = c.getSubject();
    if (p && !isOwnerPlayer(p)) {
        p.send("\u00a7cBu komut sadece " + OWNER + " tarafindan kullanilabilir.");
        return;
    }

    startLoop(c);
    if (p) p.send("\u00a77Lal sistemi aktif.");
}
```
