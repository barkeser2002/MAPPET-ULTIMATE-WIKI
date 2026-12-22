# kaosparcalama.js — elGorseli() (satır 1021)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// sahibin eller ve g\u00f6zleri k\u0131z\u0131l parlar (Wanda)
function elGorseli(p, w, tt)
{
    var pos = p.getPosition();
    var yaw = Number(p.getRotations().y) * Math.PI / 180;
    var look = p.getLook();
    var sag = [-Math.cos(yaw), -Math.sin(yaw)];
    var eh = Number(p.getEyeHeight());

    for (var el = -1; el <= 1; el += 2)
    {
        var hx = pos.x + sag[0] * 0.42 * el + look.x * 0.5, hz = pos.z + sag[1] * 0.42 * el + look.z * 0.5, hy = pos.y + 1.25;

        for (var k = 0; k < 5; k++) toz(w, hx + rnd(-0.18, 0.18), hy + rnd(-0.18, 0.18), hz + rnd(-0.18, 0.18), k % 2 ? PEMBE : KIRMIZI);

        // kaos sarmal\u0131
        var a = tt * 0.4 + el;

        toz(w, hx + Math.cos(a) * 0.28, hy + Math.sin(a) * 0.28, hz, KIRMIZI);
    }

    // g\u00f6zler
    toz(w, pos.x + look.x * 0.28 + sag[0] * 0.13, pos.y + eh, pos.z + look.z * 0.28 + sag[1] * 0.13, KIRMIZI);
    toz(w, pos.x + look.x * 0.28 - sag[0] * 0.13, pos.y + eh, pos.z + look.z * 0.28 - sag[1] * 0.13, KIRMIZI);
}
```
