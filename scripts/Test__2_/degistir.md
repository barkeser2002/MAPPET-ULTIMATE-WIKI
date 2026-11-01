# Test (2).js — degistir() (satır 314)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function degistir(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;
    var target = getLookPlayer(p, 32);
    if (!target) {
        p.send("\u00a7cYer degistirecegin oyuncuya bak veya menuyu kullan.");
        return;
    }
    swapByName(c, p, target.getName());
}
```
