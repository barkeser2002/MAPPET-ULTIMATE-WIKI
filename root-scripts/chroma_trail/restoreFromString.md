# chroma_trail.js — restoreFromString() (satır 259)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreFromString(server, str, owner, strict) {
    var keep = [];
    str = trim(str);
    if (str.length === 0) return keep;

    var claims = getClaims();
    var worlds = {};
    var parts = str.split(";");
    for (var i = 0; i < parts.length; i++) {
        var f = parts[i].split(",");
        if (f.length < 8) continue;
        var dim = Number(f[0]), x = Number(f[1]), y = Number(f[2]), z = Number(f[3]);
        var k = keyOf(dim, x, y, z);
        var v = claims.get(k);
        var claimed = v !== null && v !== undefined;
        if (claimed && !(owner && String(v).indexOf(owner + "#") === 0)) continue;

        if (worlds[dim] === undefined) {
            try { worlds[dim] = server.getWorld(dim); } catch (e1) { worlds[dim] = null; }
        }
        var r = -1;
        try {
            var st = (strict || f[8] === "s") && !claimed;
            r = putBack(worlds[dim], x, y, z, f[4], Number(f[5]), makeState(f[6], Number(f[7])), st);
        } catch (e2) {}

        if (r === -1) keep.push(parts[i]);
        else if (claimed) claims.remove(k);
    }
    return keep;
}
```
