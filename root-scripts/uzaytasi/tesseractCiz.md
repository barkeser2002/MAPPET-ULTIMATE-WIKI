# uzaytasi.js — tesseractCiz() (satır 1623)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function tesseractCiz(B, cx, cy, boy)
{
    var g = B.g;
    var t = (simdi() / 1000) % 360;
    var ay = t * 0.9, ax = t * 0.55;
    var sy = Math.sin(ay), cy2 = Math.cos(ay), sx = Math.sin(ax), cx2 = Math.cos(ax);
    var noktalar = [];
    var i, j, k;

    // parıltı
    for (i = 3; i >= 1; i--) g.rect(cx - boy - i * 3, cy - boy - i * 3, (boy + i * 3) * 2, (boy + i * 3) * 2, argb(C_MAVI, 10));

    function donusum(x, y, z, olcek)
    {
        var x1 = x * cy2 + z * sy, z1 = -x * sy + z * cy2;
        var y1 = y * cx2 - z1 * sx, z2 = y * sx + z1 * cx2;
        var p = 1 / (1 - z2 * 0.0035 * boy);

        return { x: cx + x1 * olcek * p, y: cy + y1 * olcek * p };
    }

    // 0-7 dış küp, 8-15 iç küp
    for (k = 0; k < 2; k++)
    {
        var o = k === 0 ? boy : boy * 0.5;

        for (i = 0; i < 8; i++) noktalar.push(donusum((i & 1) ? 1 : -1, (i & 2) ? 1 : -1, (i & 4) ? 1 : -1, o));
    }

    for (k = 0; k < 2; k++)
    {
        for (i = 0; i < 8; i++)
        {
            for (j = i + 1; j < 8; j++)
            {
                var fark = i ^ j;

                if (fark === 1 || fark === 2 || fark === 4)
                {
                    cizgi(g, noktalar[k * 8 + i].x, noktalar[k * 8 + i].y, noktalar[k * 8 + j].x, noktalar[k * 8 + j].y, k === 0 ? C_MAVI : C_MOR, k === 0 ? 255 : 210);
                }
            }
        }
    }

    for (i = 0; i < 8; i++) cizgi(g, noktalar[i].x, noktalar[i].y, noktalar[8 + i].x, noktalar[8 + i].y, C_MAVI, 110);

    g.rect(cx - 1, cy - 1, 3, 3, argb(0xffffff, 255));
}
```
