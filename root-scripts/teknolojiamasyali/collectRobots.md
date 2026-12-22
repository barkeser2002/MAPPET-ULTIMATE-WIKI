# teknolojiamasyali.js — collectRobots() (satır 275)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  TARAMA
// ---------------------------------------------------------------------
function collectRobots(c, p, R, owner)
{
    var out = [];
    var seen = {};
    var base = "@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=" + R;
    var sels = [];
    var i;

    for (i = 0; i < ROBOT_TYPES.length; i++) sels.push(base + ",type=" + ROBOT_TYPES[i] + "]");
    for (i = 0; i < ROBOT_TAGS.length; i++) sels.push(base + ",tag=" + ROBOT_TAGS[i] + "]");

    for (var s = 0; s < sels.length; s++)
    {
        var list = toArr(c.getServer().getEntities(sels[s]));

        for (var k = 0; k < list.length; k++)
        {
            var e = list[k];
            var key = String(e.getUniqueId());

            if (seen[key] || e.isPlayer() || e.getHp() <= 0) continue;

            seen[key] = true;
            out.push(e);
        }
    }

    return out;
}
```
