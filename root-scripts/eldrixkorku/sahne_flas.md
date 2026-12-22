# eldrixkorku.js — sahne_flas() (satır 2135)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Beyaz flaş: ani parlama, hızla sönme
function sahne_flas(ui, i, n, tohum, metin)
{
    var alfalar = [0xFF, 0xE0, 0xB0, 0x80, 0x50, 0x28];

    tamGrafik(ui).rect(argb(alfalar[Math.min(i, alfalar.length - 1)], 0xFFFFFF));
}
```
