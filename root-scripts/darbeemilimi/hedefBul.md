# darbeemilimi.js — hedefBul() (satır 76)

[← darbeemilimi.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefBul(c, oyuncu) {
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();

    var eyeY = pos.y + 1.62;
    var yawRad = rot.z * (Math.PI / 180);
    var pitchRad = rot.x * (Math.PI / 180);

    var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
    var dirY = -Math.sin(pitchRad);
    var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

    var yakinlar = world.getEntities(pos.x, pos.y, pos.z, MENZIL + 1);
    var enIyiHedef = null;
    var enIyiAci = ACI_ESIGI;

    for (var i = 0; i < yakinlar.length; i++) {
        var e = yakinlar[i];
        if (!e || e.isSame(oyuncu) || !(e.isPlayer() || e.isNpc())) continue;

        var ePos = e.getPosition();
        var toX = ePos.x - pos.x;
        var toY = (ePos.y + 1.0) - eyeY;
        var toZ = ePos.z - pos.z;
        var mesafe = Math.sqrt(toX * toX + toY * toY + toZ * toZ);
        if (mesafe > MENZIL || mesafe < 0.01) continue;

        var dot = dirX * (toX / mesafe) + dirY * (toY / mesafe) + dirZ * (toZ / mesafe);
        var aci = Math.acos(Math.max(-1, Math.min(1, dot))) * (180 / Math.PI);

        if (aci < enIyiAci) {
            enIyiAci = aci;
            enIyiHedef = e;
        }
    }
    return enIyiHedef;
}
```
