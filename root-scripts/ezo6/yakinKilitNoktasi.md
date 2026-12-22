# ezo6.js — yakinKilitNoktasi() (satır 191)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
// Saldırganın vurduğu yöne göre OyuncuAdi'in 1 blok yakınındaki kilit noktasını hesaplar
function yakinKilitNoktasi(w, p, yon) {
    var pp = p.getPosition();
    var yaw = Number(p.getYaw()) * Math.PI / 180;

    var ileriX = -Math.sin(yaw);
    var ileriZ = Math.cos(yaw);
    var sagX   = -Math.cos(yaw);
    var sagZ   = -Math.sin(yaw);

    var vx, vz;
    if (yon === "sag") {
        // Sağ ön çapraz / sağ taraf (1 blok yakını)
        vx = sagX * 0.85 + ileriX * 0.52;
        vz = sagZ * 0.85 + ileriZ * 0.52;
    } else if (yon === "sol") {
        // Sol ön çapraz / sol taraf (1 blok yakını)
        vx = -sagX * 0.85 + ileriX * 0.52;
        vz = -sagZ * 0.85 + ileriZ * 0.52;
    } else {
        // Ön taraf (1 blok yakını)
        vx = ileriX;
        vz = ileriZ;
    }

    var len = Math.sqrt(vx * vx + vz * vz);
    if (len < 0.001) { vx = ileriX; vz = ileriZ; len = 1; }
    vx /= len;
    vz /= len;

    var kx = Number(pp.x) + vx * CONFIG.yakinaMesafe;
    var kz = Number(pp.z) + vz * CONFIG.yakinaMesafe;
    var ky = yuzeyY(w, kx, kz, Number(pp.y));

    // OyuncuAdi'e bakan yaw açısı
    var bakYaw = yawHesapla(Number(pp.x) - kx, Number(pp.z) - kz);
    return { x: kx, y: ky, z: kz, yaw: bakYaw };
}
```
