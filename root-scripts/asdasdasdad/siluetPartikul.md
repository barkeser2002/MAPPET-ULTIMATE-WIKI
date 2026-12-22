# asdasdasdad.js — siluetPartikul() (satır 102)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  v1.3 — PARTİKÜL TABANLI SİLÜET (Steve YOK)
// ---------------------------------------------------------------------
// Duman + kırmızı göz partiküllerinden oluşan soyut silüet.
// dx, dz: oyuncuya göre offset. yaw: derece.
function siluetPartikul(c, h, dx, dz, yaw) {
    try {
        var po = h.getPosition();
        var w = dunya(c, h);
        var pt = mappet.getParticleType("smoke");
        var goz = null;
        try { goz = mappet.getParticleType("redstone"); } catch (e) { goz = pt; }

        var px = po.x + dx, py = po.y, pz = po.z + dz;

        // Vücut: duman bulutu (insan silüeti)
        w.spawnParticles(pt, true, px, py + 1.8, pz, 4, 0.12, 0.1, 0.12, 0);  // kafa
        w.spawnParticles(pt, true, px, py + 1.5, pz, 6, 0.2, 0.15, 0.2, 0);    // omuz
        w.spawnParticles(pt, true, px, py + 1.1, pz, 6, 0.18, 0.2, 0.18, 0);   // gövde
        w.spawnParticles(pt, true, px - 0.12, py + 0.6, pz, 4, 0.1, 0.3, 0.1, 0); // sol bacak
        w.spawnParticles(pt, true, px + 0.12, py + 0.6, pz, 4, 0.1, 0.3, 0.1, 0); // sağ bacak

        // Kırmızı gözler (Entity 303 tarzı)
        var yawRad = (yaw || 0) * Math.PI / 180;
        var gx = Math.sin(yawRad) * 0.18;
        var gz = Math.cos(yawRad) * 0.18;
        w.spawnParticles(goz, true, px + gx, py + 1.85, pz + gz, 2, 0.05, 0.05, 0.05, 0);
        w.spawnParticles(goz, true, px - gx, py + 1.85, pz - gz, 2, 0.05, 0.05, 0.05, 0);
    } catch (e) {}
}
```
