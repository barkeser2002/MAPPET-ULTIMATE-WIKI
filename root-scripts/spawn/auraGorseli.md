# spawn.js — auraGorseli() (satır 656)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GORSEL: AURA
// ---------------------------------------------------------------------
function auraGorseli(p, w, tt, ayar)
{
    var pos = p.getPosition();
    var look = p.getLook();
    var yaw = Number(p.getRotations().y) * Math.PI / 180;
    var n = [0, 5, 8, 12][ayar.fx];
    var i;

    // ye\u015fil cehennem alevleri: y\u00fckselen \u00e7izgiler
    for (i = 0; i < n; i++)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(0.2, 0.55);
        var y = pos.y + rnd(0, 1.8);

        toz(w, pos.x + Math.cos(a) * r, y, pos.z + Math.sin(a) * r, i % 3 === 0 ? SARI : (i % 2 ? YESIL : KOYUYESIL));
    }

    if (tt % 3 === 0) par(w, "flame", pos.x + rnd(-0.4, 0.4), pos.y + 0.1, pos.z + rnd(-0.4, 0.4), 1, 0.0, 0.0, 0.0, 0.04);
    if (tt % 6 === 0) par(w, "largesmoke", pos.x, pos.y + 1.9, pos.z, 1, 0.3, 0.1, 0.3, 0.01);

    // yanan ye\u015fil g\u00f6zler
    if (ayar.gozler)
    {
        var eh = Number(p.getEyeHeight());
        var sx = -Math.cos(yaw) * 0.13, sz = -Math.sin(yaw) * 0.13;

        toz(w, pos.x + Number(look.x) * 0.28 + sx, pos.y + eh, pos.z + Number(look.z) * 0.28 + sz, YESIL);
        toz(w, pos.x + Number(look.x) * 0.28 - sx, pos.y + eh, pos.z + Number(look.z) * 0.28 - sz, YESIL);
        toz(w, pos.x + Number(look.x) * 0.3 + sx, pos.y + eh + 0.05, pos.z + Number(look.z) * 0.3 + sz, BEYAZ);
        toz(w, pos.x + Number(look.x) * 0.3 - sx, pos.y + eh + 0.05, pos.z + Number(look.z) * 0.3 - sz, BEYAZ);
    }
}
```
