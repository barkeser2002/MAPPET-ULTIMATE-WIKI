# Test (2).js — getLookPlayer() (satır 654)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function getLookPlayer(p, range) {
    var rt = p.rayTrace(range);
    if (!rt || !rt.isEntity()) return null;
    var e = rt.getEntity();
    if (!e || !e.isPlayer()) return null;
    return e;
}
```
