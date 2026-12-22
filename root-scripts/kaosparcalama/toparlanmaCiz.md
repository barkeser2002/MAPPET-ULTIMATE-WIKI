# kaosparcalama.js — toparlanmaCiz() (satır 952)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// toparlanma: par\u00e7alar g\u00f6vdeye geri u\u00e7ar
function toparlanmaCiz(w, rec, k, tt)
{
    var adim = [0, 0.34, 0.24, 0.17][rec.fx];
    var dolgu = [0, 3, 6, 10][rec.fx];
    var f = ease(k);

    for (var i = 0; i < PARCA.length; i++)
    {
        var d = parcaDurum(rec, i, rec.fr.ph, rec.fr.k, tt);
        var yaw = rec.yaw * Math.PI / 180;
        var hedef = yerelDunya(rec, yaw, PARCA[i].c, 0, rec.gy + 0.05, 0);

        kutuCiz(w, lerp(d.c[0], hedef[0], f), lerp(d.c[1], hedef[1] + 0.15, f), lerp(d.c[2], hedef[2], f), PARCA[i].s,
            lerp(d.r[0], yaw, f), lerp(d.r[1], Math.PI / 2, f), lerp(d.r[2], 0, f), adim, dolgu, 1.0);
    }

    // birle\u015fme parlamas\u0131
    if (k > 0.85) par(w, "endRod", rec.x, rec.gy + 0.4, rec.z, 8, 0.5, 0.3, 0.5, 0.1);
}
```
