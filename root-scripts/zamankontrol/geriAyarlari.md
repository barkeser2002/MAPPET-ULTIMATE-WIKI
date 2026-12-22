# zamankontrol.js — geriAyarlari() (satır 1699)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   EKRAN 1: ANA EKRAN (her şey tek bakışta)
// =====================================================================
function geriAyarlari(p)
{
    return {
        mod: ayarSayi(p, "zs_g_mod", 0),
        hizIdx: Math.min(GERI_HIZLAR.length - 1, ayarSayi(p, "zs_g_hiz", 1)),
        hp: ayarSayi(p, "zs_g_hp", 1) === 1,
        efekt: ayarSayi(p, "zs_g_efekt", 1) === 1,
        hedef: ayarSayi(p, "zs_g_hedef", 0)
    };
}
```
