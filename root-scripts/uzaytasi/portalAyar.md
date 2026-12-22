# uzaytasi.js — portalAyar() (satır 792)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalAyar(p)
{
    return {
        boyut: Math.min(PORTAL_BOYUTLARI.length - 1, ayarSayi(p, "uz_p_boyut", 1)),
        sure: Math.min(PORTAL_SURELERI.length - 1, ayarSayi(p, "uz_p_sure", 1)),
        yon: ayarSayi(p, "uz_p_yon", 0),
        erisim: ayarSayi(p, "uz_p_erisim", 0),
        a: ayarSayi(p, "uz_p_a", 0),
        b: ayarMetin(p, "uz_p_b") || "bekle"
    };
}
```
