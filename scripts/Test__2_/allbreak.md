# Test (2).js — allbreak() (satır 262)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function allbreak(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;

    var s = loadState();
    var count = s.traps.length;
    s.traps = [];
    saveState(s);

    var pos = p.getPosition();
    removeSound(c, pos.x, pos.y + 1, pos.z);
    p.send("\u00a77" + count + " aktif tuzak devre disi birakildi.");
}
```
