# simbiyort.js — infect() (satır 222)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BAĞ KUR / AYRIL
// ---------------------------------------------------------------------
function infect(c, s)
{
    var name = s.getName();

    if (bonds[name]) return "[cZaten bir konağın var.";

    var sp = s.getPosition();
    var best = null;
    var bestD = RANGE * RANGE;
    var list = toArr(c.getServer().getEntities("@a[name=!" + name + "]"));

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (e.getDimension() !== s.getDimension()) continue;

        var d = dist2(e.getPosition(), sp);

        if (d < bestD) { bestD = d; best = e; }
    }

    if (best === null) return "[cYakında (" + RANGE + " blok) oyuncu yok.";

    for (var k in bonds)
    {
        if (bonds[k].host === best.getName()) return "[cO oyuncu zaten enfekte.";
    }

    bonds[name] = { host: best.getName(), mode: 0, t: 0, rage: 0, cdWave: 0, cdRage: 0 };

    if (!looping)
    {
        looping = true;
        c.scheduleScript("tick", TICK);
    }

    return "[5" + best.getName() + "[r içine sızıyorsun...";
}
```
