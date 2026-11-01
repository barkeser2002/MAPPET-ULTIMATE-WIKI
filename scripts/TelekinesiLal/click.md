# TelekinesiLal.js — click() (satır 111)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function click(c) {
    var p = getPlayer(c);
    var s = loadState();

    if (!p || !p.isPlayer()) p = findPlayer(c, s.owner);
    if (!p || !p.isPlayer() || !isOwner(p)) return;

    if (!s.active || s.mode !== "hold") return;

    try {
        throwHeld(c, p, s);
        try { c.cancel(); } catch (e) {}
    } catch (err) {
        p.send("\u00a7c[Kisil] Click hatasi: " + err);
    }
}
```
