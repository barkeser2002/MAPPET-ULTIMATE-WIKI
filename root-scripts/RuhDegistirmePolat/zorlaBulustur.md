# RuhDegistirmePolat.js — zorlaBulustur() (satır 385)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ZORLA YAKLAŞTIRMA
// ---------------------------------------------------------------------
// Oyuncuları, boş bir noktada yan yana (aralarında temasMesafe'den az boşlukla)
// ışınlar. Uygun nokta bulunamazsa false döner.
function zorlaBulustur(c, a, b)
{
    var pa = a.getPosition();
    var pb = b.getPosition();
    var dx = pb.x - pa.x;
    var dz = pb.z - pa.z;
    var dxz = Math.sqrt(dx * dx + dz * dz);
    var ux = dxz > 0.05 ? dx / dxz : 1;
    var uz = dxz > 0.05 ? dz / dxz : 0;
    var yarim = AYAR.temasMesafe * 0.4;
    var dunya = a.getWorld();
    var adaylar = [
        { x: (pa.x + pb.x) / 2, y: Math.max(pa.y, pb.y), z: (pa.z + pb.z) / 2 },
        { x: pa.x, y: pa.y, z: pa.z },
        { x: pb.x, y: pb.y, z: pb.z }
    ];

    for (var i = 0; i < adaylar.length; i++)
    {
        var m = adaylar[i];
        var ax = m.x - ux * yarim, az = m.z - uz * yarim;
        var bx = m.x + ux * yarim, bz = m.z + uz * yarim;

        if (!bosMu(dunya, ax, m.y, az) || !bosMu(dunya, bx, m.y, bz)) continue;

        tpEt(c, a, ax, m.y, az, bakisYaw(ux, uz));
        tpEt(c, b, bx, m.y, bz, bakisYaw(-ux, -uz));

        return true;
    }

    return false;
}
```
