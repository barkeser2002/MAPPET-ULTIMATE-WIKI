# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](iskeletCikarSahnesi-2.md)

```javascript
// =====================================================================
//  ANA SAHNE
// =====================================================================
function iskeletCikarSahnesi(c, p, h) {
    var w = c.getWorld();
    var ad = pName(p);

    var hp0 = h.getPosition();
    var hh = 1.8;
    try { hh = Number(h.getHeight()); } catch (eH) {}

    var toDoomX = Number(p.getPosition().x) - Number(hp0.x);
    var toDoomZ = Number(p.getPosition().z) - Number(hp0.z);
    var hedefYaw = yawHesapla(toDoomX, toDoomZ);

    var radH = hedefYaw * Math.PI / 180;
    var bakX = -Math.sin(radH);
    var bakZ = Math.cos(radH);

    var doomX = Number(hp0.x) + bakX * CONFIG.onMesafe;
    var doomZ = Number(hp0.z) + bakZ * CONFIG.onMesafe;
    var doomY = yuzeyY(w, doomX, doomZ, Number(hp0.y));
    var doomYaw = yawHesapla(Number(hp0.x) - doomX, Number(hp0.z) - doomZ);

    var kilitPos = {
        x: Number(hp0.x),
        y: yuzeyY(w, Number(hp0.x), Number(hp0.z), Number(hp0.y)),
        z: Number(hp0.z),
        yaw: hedefYaw
    };

    var eskiGamemode = gamemodeAl(h);

    try {
        p.setPosition(doomX, doomY, doomZ);
        p.setMotion(0, 0, 0);
        p.setFallDistance(0);
        try { p.setRotation(doomYaw, 0); } catch (eR1) {}
    } catch (eP1) {}

    try {
        h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
        h.setMotion(0, 0, 0);
        h.setFallDistance(0);
        try { h.setRotation(kilitPos.yaw, 0); } catch (eR2) {}
        iksir(h, "slowness", 240, 250);
    } catch (eP2) {}
```
