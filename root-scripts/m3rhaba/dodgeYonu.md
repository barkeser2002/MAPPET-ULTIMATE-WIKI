# m3rhaba.js — dodgeYonu() (satır 504)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
// Saldırganın baktığı yöne göre sağ ve sol dodge hesaplama
function dodgeYonu(p, saldiran) {
    var pos = p.getPosition();
    var ap = null;
    var yaw = Number(p.getYaw());

    if (saldiran) {
        try {
            ap = saldiran.getPosition();
            yaw = Number(saldiran.getYaw());
        } catch (e) {
            ap = null;
        }
    }

    if (isNaN(yaw)) yaw = Number(p.getYaw());

    var rad = yaw * Math.PI / 180;

    // Saldırganın sağ yönü
    var sagX = -Math.cos(rad);
    var sagZ = -Math.sin(rad);

    // Saldırganın ileri yönü
    var ileriX = -Math.sin(rad);
    var ileriZ = Math.cos(rad);

    var yon = 1;

    if (ap) {
        var dx = Number(pos.x) - Number(ap.x);
        var dz = Number(pos.z) - Number(ap.z);

        // Wesker saldırganın hangi tarafında?
        var yan = dx * sagX + dz * sagZ;

        if (Math.abs(yan) > 0.12) {
            // Saldırganın sağındaysa soluna, solundaysa sağına kaç
            yon = yan > 0 ? -1 : 1;
        }
        else {
            // Tam karşı karşıyalarsa saldırganın sağına kaç
            var on = dx * ileriX + dz * ileriZ;
            yon = on >= 0 ? 1 : -1;
        }
    }

    return {
        x: sagX * yon,
        z: sagZ * yon,
        yon: yon
    };
}
```
