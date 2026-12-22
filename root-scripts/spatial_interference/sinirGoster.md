# spatial_interference.js — sinirGoster() (satır 1569)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function sinirGoster(c, p, zid)
{
    var ad = String(p.getName());
    var veri = veriOku(c);
    var z = bolgeBul(veri, zid);

    if (z === null) return S + "cBölge bulunamadı.";
    if (Number(p.getDimension()) !== Number(z.dim)) return S + "cBölge başka bir boyutta (" + dimAdi(z.dim) + ").";

    var pts = sinirNoktalari(z);

    function patlat(k)
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || k >= 8) return;

        try
        {
            var tip = mappet.getParticleType("endRod");
            var dunya = pp.getWorld();

            for (var i = 0; i < pts.length; i++)
            {
                dunya.spawnParticles(pp, tip, true, z.x + pts[i][0], z.y + pts[i][1], z.z + pts[i][2], 1, 0, 0, 0, 0);
            }
        }
        catch (err) {}

        sonra(c, 8, function () { patlat(k + 1); });
    }

    patlat(0);

    return S + "dSınır gösteriliyor (" + pts.length + " nokta)";
}
```
