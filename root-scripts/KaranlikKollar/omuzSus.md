# KaranlikKollar.js — omuzSus() (satır 361)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Omuzluk: omuzda dönen halka, küçük küre ve dışa/yukarı 3 diken
function omuzSus(world, S, y, s, adim)
{
    if (!OMUZLUK) return;

    // Yatay dönen halka
    for (var k = 0; k < 8; k++)
    {
        var a = k * 0.7854 + adim * 0.06 * s;

        karaToz(world, S.x + Math.cos(a) * 0.34, S.y + 0.05, S.z + Math.sin(a) * 0.34);
    }

    // Küre (omuz topuzu)
    for (var i = 0; i < 5; i++)
    {
        var u = Math.random() * 2 - 1;
        var f = Math.random() * 6.2832;
        var q = Math.sqrt(1 - u * u);

        karaToz(world, S.x + q * Math.cos(f) * 0.26, S.y + 0.05 + u * 0.26, S.z + q * Math.sin(f) * 0.26);
    }

    // Diken: dışa ve yukarı
    for (var d = 0; d < 3; d++)
    {
        var ang = (d - 1) * 0.5;                      // üç diken hafif yelpaze
        var dx = y.yanX * s * Math.cos(ang) + y.onX * Math.sin(ang);
        var dz = y.yanZ * s * Math.cos(ang) + y.onZ * Math.sin(ang);

        for (var m = 1; m <= 4; m++)
        {
            var l = m * 0.14;

            karaToz(world, S.x + dx * l * 1.2, S.y + 0.1 + l * 1.4, S.z + dz * l * 1.2);
        }
    }
}
```
