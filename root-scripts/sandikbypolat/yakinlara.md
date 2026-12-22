# sandikbypolat.js — yakinlara() (satır 76)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yakinlara(c, x, y, z, mesaj, ses, sesYuksekligi)
{
    var oyuncular = c.getServer().getAllPlayers();
    var sinir = AYAR.mesafe * AYAR.mesafe;

    for each (var p in oyuncular)
    {
        var pos = p.getPosition();
        var dx = pos.x - x;
        var dy = pos.y - y;
        var dz = pos.z - z;

        if (dx * dx + dy * dy + dz * dz > sinir) continue;

        if (mesaj) p.send(mesaj);
        if (ses) p.playSound(ses, x, y, z, sesYuksekligi, 1.0);
    }
}
```
