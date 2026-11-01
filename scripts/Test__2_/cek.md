# Test (2).js — cek() (satır 303)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function cek(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;
    var target = getLookPlayer(p, 32);
    if (!target) {
        p.send("\u00a7cCekecegin oyuncuya bak veya menuyu kullan.");
        return;
    }
    pullByName(c, p, target.getName());
}
```
