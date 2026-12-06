# codemanmorph.js — efekt() (satır 345)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// 18 tick suren kirmizi halka efekti (tek closure, oyuncu her tick isimle bulunur)
function efekt(c, oy) {
    var t = 0, toz = null, duman = null;
    try { toz = mappet.getParticleType("reddust"); duman = mappet.getParticleType("largesmoke"); } catch (e) {}
    var adim = function (ev) {
        var pl = null;
        try { pl = ev.getServer().getPlayer(oy); } catch (e1) {}
        if (!pl) return;
        var w = pl.getWorld(), pp = pl.getPosition(), r = 0.5 + t * 0.35;
        try {
            for (var k = 0; k < 20; k++) {
                var a = (k / 20) * Math.PI * 2 + t * 0.1;
                if (toz) w.spawnParticles(toz, true, pp.x + Math.cos(a) * r, pp.y + 0.2 + t * 0.12, pp.z + Math.sin(a) * r, 0, 0.85, 0.05, 0.05, 1.0);
            }
            if (duman) w.spawnParticles(duman, true, pp.x, pp.y + 1, pp.z, 3, 0.6, 0.8, 0.6, 0.02);
        } catch (e2) {}
        t++;
        if (t < 18) ev.scheduleScript(1, adim);
    };
    c.scheduleScript(1, adim);
}
```
