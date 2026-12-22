# amasyalihile.js — radarText() (satır 388)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- radar
function radarText(p, pos, range)
{
    var AQ = mappet.style("aqua", "bold");
    var GR = mappet.style("gray");
    var WH = mappet.style("white");
    var list = p.getWorld().getEntities(pos.x, pos.y, pos.z, range);
    var found = [];

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!e.isPlayer() || e.isSame(p)) continue;

        var ep = e.getPosition();
        var dx = ep.x - pos.x, dy = ep.y - pos.y, dz = ep.z - pos.z;

        found.push({
            name: String(e.getName()),
            dist: Math.sqrt(dx * dx + dy * dy + dz * dz),
            arrow: arrow(p, dx, dz),
            dy: dy
        });
    }

    if (found.length === 0)
    {
        return AQ + "RADAR " + GR + "| " + mappet.style("dark_gray") + range + " blok icinde oyuncu yok";
    }

    found.sort(function (a, b) { return a.dist - b.dist; });

    var parts = [];

    for (var k = 0; k < found.length && k < 4; k++)
    {
        var f = found[k];
        var col = f.dist < 10 ? mappet.style("red") : (f.dist < 25 ? mappet.style("yellow") : mappet.style("green"));
        var h = f.dy > 1.5 ? " \u25B2" : (f.dy < -1.5 ? " \u25BC" : "");

        parts.push(WH + f.name + " " + col + Math.round(f.dist) + "m " + mappet.style("aqua") + f.arrow + h);
    }

    return AQ + "RADAR " + GR + "| " + parts.join(GR + "   \u2022   ");
}
```
