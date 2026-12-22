# zamankontrol.js — baslikGoster() (satır 410)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Çevredeki oyunculara büyük başlık gösterir
function baslikGoster(c, sahip, dunya, merkez, yaricap, key)
{
    var m = mesajBul(key);

    if (!m) return;

    var a = mesajAyar(sahip.getStates(), m);
    var kod = RENK_KOD[a.renk] || "§e";
    var ps = liste(c.getServer().getAllPlayers());

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var q = ps[i].getPosition();
            var dx = q.x - merkez.x, dy = q.y - merkez.y, dz = q.z - merkez.z;

            if (Number(ps[i].getDimension()) !== Number(sahip.getDimension())) continue;
            if (Math.sqrt(dx * dx + dy * dy + dz * dz) > yaricap + 1) continue;

            ps[i].sendTitle(kod + "§l" + a.text);
        }
        catch (err) {}
    }
}
```
