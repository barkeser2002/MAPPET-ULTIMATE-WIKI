# uzaytasi.js — portalGecir() (satır 1205)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalGecir(c, e, d, kaynak, simdiMs)
{
    var D = depo();
    var hedefDim = kaynak === 0 ? d[6] : d[1];
    var hx = kaynak === 0 ? d[7] : d[2], hy = kaynak === 0 ? d[8] : d[3], hz = kaynak === 0 ? d[9] : d[4];
    var hyaw = kaynak === 0 ? d[10] : d[5];
    var vb = yonVek(hyaw);
    var wb = dunyaAl(c, hedefDim);
    var ex = hx + vb.fx * 1.6, ey = hy, ez = hz + vb.fz * 1.6;
    var g = guvenliYer(wb, ex, ey, ez);

    if (g !== null) { ex = g.x; ey = g.y; ez = g.z; }

    var kx = e.getPosition();

    parcacik(dunyaAl(c, kaynak === 0 ? d[1] : d[6]), "portal", kx.x, kx.y + 1, kx.z, 12, 0.3, 0.6, 0.3, 0.6);

    if (Number(e.getDimension()) !== Number(hedefDim)) e.setDimension(Number(hedefDim));

    e.setPosition(ex, ey, ez);

    try { e.setRotations(e.getPitch(), hyaw, hyaw); } catch (err) {}

    D.get("pcd").put(String(e.getUniqueId()), simdiMs + AYAR.portalIzinSn * 1000);
    parcacik(wb, "portal", ex, ey + 1, ez, 14, 0.3, 0.6, 0.3, 0.6);

    try { wb.playSound("minecraft:entity.endermen.teleport", ex, ey, ez, 0.6, 1.4); } catch (err2) {}
}
```
