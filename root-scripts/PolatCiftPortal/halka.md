# PolatCiftPortal.js — halka() (satır 265)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yatay halka: n nokta, r yarıçap, ofs başlangıç açısı (radyan)
//  renk verilirse renkli toz, yoksa "ad" partikülü; disa = true ise partiküller dışa doğru
//  (hiz negatifse içe doğru) hareket eder
function halka(world, ad, renk, x, y, z, r, n, ofs, disa, hiz)
{
    for (var i = 0; i < n; i++)
    {
        var a = ofs + i * 6.2831853 / n;
        var cx = Math.cos(a);
        var sz = Math.sin(a);
        var px = x + cx * r;
        var pz = z + sz * r;

        if (renk)
        {
            toz(world, renk, px, y, pz);
        }
        else if (disa)
        {
            par(world, ad, px, y, pz, 0, cx, 0.1, sz, hiz);
        }
        else
        {
            par(world, ad, px, y, pz, 1, 0, 0, 0, 0);
        }
    }
}
```
