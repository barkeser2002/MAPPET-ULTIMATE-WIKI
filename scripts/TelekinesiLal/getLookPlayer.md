# TelekinesiLal.js — getLookPlayer() (satır 539)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function getLookPlayer(p, range) {
    try {
        var rt = p.rayTrace(range);
        if (!rt || !rt.isEntity()) return null;
        var e = rt.getEntity();
        if (!e || !e.isPlayer || !e.isPlayer()) return null;
        return e;
    } catch (e1) {
        return null;
    }
}
```
