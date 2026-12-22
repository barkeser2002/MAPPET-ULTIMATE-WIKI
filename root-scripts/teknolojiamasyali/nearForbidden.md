# teknolojiamasyali.js — nearForbidden() (satır 559)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function nearForbidden(w, x, y, z)
{
    for (var i = 0; i < NEIGH.length; i++)
    {
        var id = String(w.getBlock(x + NEIGH[i][0], y + NEIGH[i][1], z + NEIGH[i][2]).getBlockId()).toLowerCase();

        for (var k = 0; k < FORBIDDEN_NEAR.length; k++) if (id.indexOf(FORBIDDEN_NEAR[k]) >= 0) return true;
    }

    return false;
}
```
