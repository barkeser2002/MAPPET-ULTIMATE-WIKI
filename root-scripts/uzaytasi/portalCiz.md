# uzaytasi.js — portalCiz() (satır 1168)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalCiz(w, d, taraf, stil, t)
{
    if (stil.p.length === 0) return;

    var x = taraf === 0 ? d[2] : d[7], y = taraf === 0 ? d[3] : d[8], z = taraf === 0 ? d[4] : d[9];
    var yaw = taraf === 0 ? d[5] : d[10];
    var v = yonVek(yaw);
    var r = d[12];
    var cy = y + r;
    var N = 16;
    var i, a;

    for (i = 0; i < N; i++)
    {
        a = i * 2 * Math.PI / N;
        parcacik(w, stil.p[0], x + v.rx * Math.cos(a) * r, cy + Math.sin(a) * r, z + v.rz * Math.cos(a) * r, 1, 0, 0, 0, 0);
    }

    var tip2 = stil.p.length > 1 ? stil.p[1] : stil.p[0];

    for (i = 0; i < 3; i++)
    {
        a = t * 0.45 + i * 2.09;
        parcacik(w, tip2, x + v.rx * Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, z + v.rz * Math.cos(a) * r * 0.6, 1, 0, 0, 0, 0);
    }
}
```
