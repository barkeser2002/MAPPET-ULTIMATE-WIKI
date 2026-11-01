# Lal2.js — getPlayer() (satır 490)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayer(c) {
    try {
        var s = c.getSubject();
        if (s && s.isPlayer()) return s;
    } catch (e1) {}

    try { return c.getPlayer(); } catch (e2) {}
    return null;
}
```
