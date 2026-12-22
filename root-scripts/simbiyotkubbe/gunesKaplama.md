# simbiyotkubbe.js — gunesKaplama() (satır 662)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](gunesKaplama-2.md)

```javascript
// ---------------------------------------------------------------------
//  G\u00d6RSEL: g\u00fcne\u015fin kaplanmas\u0131, kubbe zar\u0131, so\u011fuk, g\u00fcn \u0131\u015f\u0131\u011f\u0131
// ---------------------------------------------------------------------
// g\u00fcne\u015f y\u00f6n\u00fcnde ufuktan akan sal\u0131nt\u0131lar + g\u00fcne\u015fi kaplayan kara k\u00fctle
function gunesKaplama(p, ws, ilerleme, fx)
{
    var pos = p.getPosition();
    var w = p.getWorld();
    var zaman = 6000;

    try { zaman = Number(w.getTime()); } catch (err) { }

    var d = gunesYonu(zaman);
    var gundüz = d.y > 0.02;

    // g\u00fcne\u015f g\u00f6ky\u00fcz\u00fcnde de\u011filse kubbe tepeden ba\u015flar
    var yon = gundüz ? d : { x: 0, y: 1, z: 0.001 };
    var mesafe = 26;
    var sx = pos.x + yon.x * mesafe, sy = pos.y + 1.6 + yon.y * mesafe, sz = pos.z + yon.z * mesafe;

    // diske dik taban
    var ux = -yon.z, uy = 0, uz = yon.x;
    var ul = Math.sqrt(ux * ux + uz * uz) || 1;

    ux /= ul; uz /= ul;

    var vx = yon.y * uz - 0 * 0, vy = yon.z * ux - yon.x * uz, vz = 0 * ux - yon.y * ux;
    var vl = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1;

    vx /= vl; vy /= vl; vz /= vl;

    var R = 4.8 * (0.3 + 0.7 * ilerleme);
    var yog = [0, 14, 26, 40][fx];
    var i;

    // kara k\u00fctle (g\u00fcne\u015fi kaplar)
    for (i = 0; i < yog * (0.4 + ilerleme); i++)
    {
        var a = rnd(0, Math.PI * 2), r = R * Math.sqrt(Math.random());

        par(p, "smoke", sx + (Math.cos(a) * ux + Math.sin(a) * vx) * r, sy + (Math.sin(a) * vy) * r + (Math.cos(a) * 0), sz + (Math.cos(a) * uz + Math.sin(a) * vz) * r, 1, 0.1, 0.1, 0.1, 0.0);
    }
```
