# zamankontrol.js — anahtar() (satır 1771)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   EKRAN 2: AYARLAR (kısa anahtarlar)
// =====================================================================
function anahtar(B, metni, id, acik, kol, sira, ipucu)
{
    return dugme(B, metni, id, kol === 0 ? 10 : 235, 74 + sira * 22, 215, 18, acik ? 0x1f8c5e : C_DUGME, ipucu);
}
```
