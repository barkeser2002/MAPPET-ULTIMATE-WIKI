# thevoidalan.js — bolgedekiler() (satır 70)

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bölgedeki oyuncuları döndürür (Invader hariç)
function bolgedekiler(c, p)
{
    var liste = [];
    var hepsi = c.getServer().getAllPlayers();
    var m = p.getPosition();

    for (var i = 0; i < hepsi.length; i++)
    {
        var o = hepsi[i];

        if (o.isSame(p)) continue;

        var op = o.getPosition();
        var dx = op.x - m.x;
        var dy = op.y - m.y;
        var dz = op.z - m.z;

        if (Math.sqrt(dx * dx + dy * dy + dz * dz) <= YARICAP) liste.push(o);
    }

    return liste;
}
```
