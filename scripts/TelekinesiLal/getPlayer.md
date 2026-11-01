# TelekinesiLal.js — getPlayer() (satır 551)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayer(c) {
    try {
        var s = c.getSubject();
        if (s && s.isPlayer()) return s;
    } catch (e1) {}

    try {
        var p = c.getPlayer();
        if (p && p.isPlayer()) return p;
    } catch (e2) {}

    return null;
}
```
