# teknolojiamasyali.js — refreshTargets() (satır 964)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function refreshTargets(c, s, st)
{
    var p = s.getPosition();
    var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z)
        + ",r=" + TARGET_RANGE + "]"));
    var out = [];

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (!allowedEntity(s, st, e)) continue;

        var ep = e.getPosition();
        var d = Math.sqrt((ep.x - p.x) * (ep.x - p.x) + (ep.y - p.y) * (ep.y - p.y) + (ep.z - p.z) * (ep.z - p.z));

        out.push({ e: e, name: e.getName(), d: d, player: e.isPlayer() });
    }

    out.sort(function (a, b) { return (b.player ? 1 : 0) - (a.player ? 1 : 0) || a.d - b.d; });

    st.targets = out.slice(0, 8);
}
```
