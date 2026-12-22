# teknolojiamasyali.js — nodeFx() (satır 632)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function nodeFx(ex, node, col)
{
    var x = node.x + 0.5, y = node.y + 0.6, z = node.z + 0.5;

    for (var i = 0; i < 6; i++) pc(ex, x + (Math.random() - 0.5) * 1.2, y + Math.random() * 1.2, z + (Math.random() - 0.5) * 1.2, i % 2 === 0 ? col : C_WHITE);

    pp(ex, "fireworksSpark", x, y + 0.3, z, 0.2, 0.2, 0.2, 0.05, 4);
}
```
