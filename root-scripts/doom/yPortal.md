# doom.js — yPortal() (satır 2877)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yPortal(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();

    if (r.portalA && r.portalB)
    {
        portalKapat(r, w);
        bekle(r, y);
        bildir(p, "\u00a77Portallar kapandi");

        return;
    }

    if (!hazir(p, r, y)) return;

    var g = gozKonum(p), l = bakis(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;
    var fx = -Math.sin(yaw), fz = Math.cos(yaw);
    var yr = CFG.portalYaricap;
    var uzak = CFG.portalUzak;
    var bt = blokIz(w, g, l, uzak + 0.6);

    if (bt) uzak = Math.max(1.2, bt.t - 0.6);

    var m = nokta(g.x + l.x * uzak, g.y + l.y * uzak, g.z + l.z * uzak);

    // Disk yere gomulmesin
    for (var i = 0; i < 4; i++)
    {
        if (!dolu(w, m.x, m.y - yr, m.z)) break;

        m.y += 0.5;
    }

    // Normal oyuncuya bakar; sag = (-nz, 0, nx)
    var pt = { x: m.x, y: m.y, z: m.z, nx: -fx, nz: -fz, rx: fz, rz: -fx, dim: Number(p.getDimension()) };

    harca(r, y.tur, y.bedel);
    bekle(r, y);

    if (!r.portalA)
    {
        r.portalA = pt;
        bildir(p, "\u00a7aPortal A \u00a77acildi \u00a78| \u00a77Ikincisi icin tekrar kullan");
    }
    else
    {
        r.portalB = pt;
        r.bagisik = {};
        bildir(p, "\u00a7bPortal B \u00a77acildi: gecis hazir \u00a78| \u00a77Kapatmak icin tekrar kullan");
    }

    buyuCemberi(w, m, { x: pt.rx, y: 0, z: pt.rz }, YUKARI, yr, 0, 1);
    ses(w, "block.end_portal.spawn", m, 0.35, 1.6);
    ses(w, "block.portal.trigger", m, 0.4, 1.8);
}
```
