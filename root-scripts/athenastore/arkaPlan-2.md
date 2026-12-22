# athenastore.js — arkaPlan() (satır 507)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](arkaPlan.md)

```javascript
    pikselYazi(g, "ATHENA STORE", m + 50, m + 9, 3, argb(0xFF, 0xFFE9A8), argb(0xFF, 0xD9A238), argb(0xFF, 0x2A1E06));
    g.text("AKSESUAR  &  MODEL  MAĞAZASI", m + 52, m + 33, argb(0xFF, 0x7FE8E2));

    // sol liste paneli ve sağ ürün paneli
    g.rect(m + 8, m + 62, 156, 150, argb(0x70, 0x000000));
    g.rect(m + 8, m + 62, 156, 1, ALTIN_ORTA);
    g.gradient(m + 168, m + 62, 264, 150, argb(0x70, 0x101B3A), argb(0x70, 0x04070F));
    g.rect(m + 168, m + 62, 264, 1, ALTIN_ORTA);

    // görsel çerçevesi
    g.rect(m + 172, m + 65, 142, 144, ALTIN_ORTA);
    g.rect(m + 173, m + 66, 140, 142, argb(0xFF, 0x05080F));

    // fiyat notu şeridi
    g.rect(m + 8, m + 216, 424, 20, ALTIN_ORTA);
    g.gradient(m + 9, m + 217, 422, 18, argb(0xFF, 0x3A2C0C), argb(0xFF, 0x1A1305));
    g.rect(m + 8, m + 216, 4, 20, ALTIN);
    g.rect(m + 428, m + 216, 4, 20, ALTIN);
}
```
