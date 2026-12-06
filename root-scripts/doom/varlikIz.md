# doom.js — varlikIz() (satır 1399)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dogru boyunca vurulabilir varliklar, yakindan uzaga
function varlikIz(p, r, w, s, d, uzun, kalin)
{
    var sonuc = [];
    var L = null;

    try { L = w.getEntities(s.x + d.x * uzun / 2, s.y + d.y * uzun / 2, s.z + d.z * uzun / 2, Math.min(48, uzun / 2 + 3)); }
    catch (err) { return sonuc; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);

        if (!hedefMi(p, r, e)) continue;

        var q = govde(e);
        var vx = q.x - s.x, vy = q.y - s.y, vz = q.z - s.z;
        var t = vx * d.x + vy * d.y + vz * d.z;

        if (t < 0 || t > uzun) continue;

        var sapma = uz(vx - d.x * t, vy - d.y * t, vz - d.z * t);
        var en = 0.3;

        try { en = Math.max(Number(e.getWidth()) * 0.5, boy(e) * 0.4); } catch (e2) {}

        if (sapma > kalin + en) continue;

        sonuc.push({ e: e, t: t });
    }

    sonuc.sort(function (a, b) { return a.t - b.t; });

    return sonuc;
}
```
