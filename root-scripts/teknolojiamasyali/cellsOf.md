# teknolojiamasyali.js — cellsOf() (satır 548)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  CİHAZ GÜCÜ (kırmızıtaş bloğu yöntemi)
// ---------------------------------------------------------------------
function cellsOf(node)
{
    var c = [{ x: node.x, y: node.y, z: node.z }];

    if (node.key === "iron_door") c.push({ x: node.x, y: node.y + 1, z: node.z });

    return c;
}
```
