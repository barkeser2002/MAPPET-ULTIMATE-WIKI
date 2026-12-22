# mahouasa.js — hedefBlokBul() (satır 61)

[← mahouasa.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun baktigi yonde ilk carptigi noktayi (katı blogun bir ustunu) bulur.
function hedefBlokBul(c, oyuncu)
{
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();

    var eyeX = pos.x;
    var eyeY = pos.y + 1.62;
    var eyeZ = pos.z;

    var yawRad = rot.z * (Math.PI / 180);
    var pitchRad = rot.x * (Math.PI / 180);

    var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
    var dirY = -Math.sin(pitchRad);
    var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

    var adim = 0.5;
    var mesafe = 0;
    var sonX = eyeX, sonY = eyeY, sonZ = eyeZ;

    while (mesafe < MENZIL)
    {
        mesafe += adim;

        var x = eyeX + dirX * mesafe;
        var y = eyeY + dirY * mesafe;
        var z = eyeZ + dirZ * mesafe;

        sonX = x; sonY = y; sonZ = z;

        var bx = Math.floor(x);
        var by = Math.floor(y);
        var bz = Math.floor(z);

        var hava = blokHavaMi(world, bx, by, bz);

        if (hava === false)
        {
            return { x: bx, y: by + 1, z: bz };
        }
    }

    return { x: Math.floor(sonX), y: Math.floor(sonY), z: Math.floor(sonZ) };
}
```
