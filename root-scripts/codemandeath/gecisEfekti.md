# codemandeath.js — gecisEfekti() (satır 130)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecisEfekti(p, x, y, z) {
    if (!HAPIS_CFG.gtaGecisEfekti) return;
    try {
        p.playSound("minecraft:entity.endermen.teleport", "master", x, y, z, 1.0, 0.85);
        p.playSound("minecraft:block.portal.travel", "master", x, y, z, 0.35, 1.35);
        p.sendTitleDurations(3, 15, 8);
        p.sendSubtitle("§7Konuma gecis yapiliyor...");
        p.sendTitle(" ");
    } catch (e) {}
    try {
        var w = p.getWorld(), pt = mappet.getParticleType("portal");
        if (w && pt) w.spawnParticles(pt, true, x, y + 1.0, z, 24, 0.5, 0.7, 0.5, 0.08);
    } catch (e2) {}
}
```
