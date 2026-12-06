# doom.js — tkTopla() (satır 2269)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bakis konisindeki canlilar ve yerdeki esyalar, imlece en yakin olanlar once
function tkTopla(p, r, w)
{
    var g = gozKonum(p), l = bakis(p);
    var yari = CFG.tkMenzil / 2;
    var cosMin = Math.cos(CFG.tkAci * Math.PI / 180);
    var aday = [], sonuc = [];
    var L = null;

    try { L = w.getEntities(g.x + l.x * yari, g.y + l.y * yari, g.z + l.z * yari, yari + 2); } catch (err) { return sonuc; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);
        var canli = false, esya = false;

        try { canli = !!e.isLivingBase(); esya = !!e.isItem(); } catch (e1) {}

        if (canli) { if (!hedefMi(p, r, e)) continue; }
        else if (!esya) continue;

        var q = govde(e);
        var vx = q.x - g.x, vy = q.y - g.y, vz = q.z - g.z;
        var u = uz(vx, vy, vz);

        if (u < 1 || u > CFG.tkMenzil) continue;

        var cs = (vx * l.x + vy * l.y + vz * l.z) / u;

        if (cs < cosMin) continue;

        aday.push({ e: e, u: u, cs: cs, canli: canli });
    }

    aday.sort(function (a, b) { return b.cs - a.cs; });

    for (var j = 0; j < aday.length && j < CFG.tkEnCok; j++) sonuc.push(aday[j]);

    return sonuc;
}
```
