# Test (2).js — main() (satır 46)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) {
        if (p) p.send("\u00a7cBu menu sadece " + OWNER + " tarafindan kullanilabilir.");
        return;
    }

    startLoop(c);
    openMainMenu(c, p);
}
```
