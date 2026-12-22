# amasyalimentalhistory.js — bolgeAdi() (satır 395)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KONUM / BÖLGE ADLANDIRMA
// ---------------------------------------------------------------------
function bolgeAdi(c, x, z, d)
{
    for (var i = 0; i < AYAR.bolgeler.length; i++)
    {
        var b = AYAR.bolgeler[i];

        if (Number(b.d) === Number(d) && x >= Math.min(b.x1, b.x2) && x <= Math.max(b.x1, b.x2) && z >= Math.min(b.z1, b.z2) && z <= Math.max(b.z1, b.z2)) return b.ad;
    }

    // Gölge Geçidi'nin ortak noktaları varsa en yakınını kullan
    try
    {
        var og = jparse(SS(c).getString("gg_ortak"), []);
        var en = null, enMesafe = 120;

        for (var j = 0; j < og.length; j++)
        {
            if (Number(og[j].d) !== Number(d)) continue;

            var dx = og[j].x - x, dz = og[j].z - z;
            var u = Math.sqrt(dx * dx + dz * dz);

            if (u < enMesafe) { enMesafe = u; en = og[j]; }
        }

        if (en !== null) return en.ad + " yakınları";
    }
    catch (err) {}

    return dimAdi(d) + " (" + sayi(x, 0) + ", " + sayi(z, 0) + ")";
}
```
