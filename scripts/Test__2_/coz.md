# Test (2).js — coz() (satır 325)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function coz(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;
    var target = getLookPlayer(p, 32);
    if (!target) {
        p.send("\u00a7cCozulecek oyuncuya bak veya menuyu kullan.");
        return;
    }
    unlockByName(c, p, target.getName());
}
```
