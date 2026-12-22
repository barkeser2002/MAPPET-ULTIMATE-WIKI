# uzaytasi.js — kuyuPatlat() (satır 1351)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kuyu kapanırken yakındakileri dışarı fırlat
function kuyuPatlat(c, d)
{
    var w = dunyaAl(c, d[1]);
    var yakin = liste(w.getEntities(d[2], d[3], d[4], d[5] + 1));

    for (var i = 0; i < yakin.length; i++)
    {
        var e = yakin[i];

        if (!e || !e.isLivingBase()) continue;

        var q = e.getPosition();
        var dx = q.x - d[2], dz = q.z - d[4];
        var u = Math.max(0.5, Math.sqrt(dx * dx + dz * dz));

        try { e.addMotion(dx / u * 0.9, 0.5, dz / u * 0.9); } catch (err) {}
    }
}
```
