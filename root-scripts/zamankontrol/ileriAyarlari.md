# zamankontrol.js — ileriAyarlari() (satır 1710)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function ileriAyarlari(p)
{
    return {
        hizIdx: Math.min(ILERI_HIZLAR.length - 1, ayarSayi(p, "zs_i_hiz", 1)),
        carp: ayarSayi(p, "zs_i_carp", 1) === 1,
        hedef: ayarSayi(p, "zs_i_hedef", 0)
    };
}
```
