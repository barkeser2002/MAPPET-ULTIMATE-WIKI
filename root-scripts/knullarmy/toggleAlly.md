# knullarmy.js — toggleAlly() (satır 322)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  MÜTTEFİK / HEDEF
// ---------------------------------------------------------------------
function toggleAlly(c, s, a)
{
    var sp = s.getPosition();
    var best = null;
    var bestD = RANGE * RANGE;
    var list = players(c);

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (e.getName() === s.getName()) continue;
        if (e.getDimension() !== s.getDimension()) continue;

        var d = dist2(e.getPosition(), sp);

        if (d < bestD) { bestD = d; best = e; }
    }

    if (best === null) return "[cYakında (" + RANGE + " blok) oyuncu yok.";

    var n = best.getName();

    if (a.allies[n])
    {
        delete a.allies[n];
        return "[7" + n + " artık düşman.";
    }

    a.allies[n] = true;

    if (a.focus === n) a.focus = null;

    return "[2" + n + " müttefik oldu.";
}
```
