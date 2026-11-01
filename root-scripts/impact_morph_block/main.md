# impact_morph_block.js — main() (satır 53)

[← impact_morph_block.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();
    if (s === null) return;

    var pos = s.getPosition();
    var x = Math.floor(pos.x) + 0.5;
    var y = Math.floor(pos.y) + Y_OFFSET;
    var z = Math.floor(pos.z) + 0.5;

    if (DEBUG) s.send("§e[spin] basladi -> " + x + " " + y + " " + z);

    spinFrame(c, x, y, z, 0);
}
```
