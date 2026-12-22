# RadrasyonPatlamasiPolat.js — hasarHesapla() (satır 62)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yarıçapa göre hasar: <=30 blok: 500, 50 blok: 800, arası doğrusal artar
function hasarHesapla(r)
{
    if (r <= 30) return HASAR_30;

    if (r >= 50) return HASAR_50;

    return Math.round(HASAR_30 + (HASAR_50 - HASAR_30) * (r - 30) / 20);
}
```
