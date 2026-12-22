# HasarAlmamaPolat.js — arkayaGec() (satır 252)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Beni saldırganın arkasına ışınlar. Başarılıysa true döner.
function arkayaGec(c, kurban, saldirgan)
{
    var yaw = saldirgan.getYaw();
    var rad = yaw * Math.PI / 180;
    var ileriX = -Math.sin(rad);
    var ileriZ = Math.cos(rad);
    var sp = saldirgan.getPosition();
    var world = saldirgan.getWorld();
    var mesafeler = [MESAFE, MESAFE * 0.66, MESAFE * 0.33];

    for (var i = 0; i < mesafeler.length; i++)
    {
        var x = sp.x - ileriX * mesafeler[i];
        var z = sp.z - ileriZ * mesafeler[i];
        var y = sp.y;

        if (!bosMu(world, x, y, z))
        {
            continue;
        }

        // Saldırganla aynı yöne bakarak (onun sırtına bakarak) belir
        c.executeCommand("/tp " + kurban.getName() + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + yaw.toFixed(1) + " 0");

        return true;
    }

    return false;
}
```
