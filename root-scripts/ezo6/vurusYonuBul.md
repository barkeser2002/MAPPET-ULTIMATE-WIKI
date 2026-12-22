# ezo6.js — vurusYonuBul() (satır 155)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
// Saldırganın "OyuncuAdi"e göre hangi yönden vurduğunu bulur:
// "sag" | "sol" | "on" | "arka"
function vurusYonuBul(p, saldiran) {
    if (!saldiran) return "on";
    try {
        var pp = p.getPosition();
        var sp = saldiran.getPosition();
        var yaw = Number(p.getYaw()) * Math.PI / 180;

        var ileriX = -Math.sin(yaw);
        var ileriZ = Math.cos(yaw);
        var sagX   = -Math.cos(yaw);
        var sagZ   = -Math.sin(yaw);

        var dx = Number(sp.x) - Number(pp.x);
        var dz = Number(sp.z) - Number(pp.z);
        var len = Math.sqrt(dx * dx + dz * dz);
        if (len < 0.001) return "on";

        var nx = dx / len;
        var nz = dz / len;

        var onCarpim  = nx * ileriX + nz * ileriZ;
        var sagCarpim = nx * sagX   + nz * sagZ;

        if (onCarpim < -0.35 && Math.abs(sagCarpim) < 0.75) {
            return "arka";
        }
        if (Math.abs(sagCarpim) >= 0.45) {
            return sagCarpim > 0 ? "sag" : "sol";
        }
        return onCarpim >= 0 ? "on" : "arka";
    } catch (e) {
        return "on";
    }
}
```
