# chroma_trail.js — blockBreak() (satır 373)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function blockBreak(c) {
    var claims = mappet.get(G_CLAIMS);
    if (claims === null || claims === undefined) return;
    var w = c.getWorld();
    if (!w) return;
    var k = keyOf(w.getDimensionId(),
        Math.floor(Number(c.getValue("x"))),
        Math.floor(Number(c.getValue("y"))),
        Math.floor(Number(c.getValue("z"))));
    var v = claims.get(k);
    if (v !== null && v !== undefined) c.cancel();
}
```
