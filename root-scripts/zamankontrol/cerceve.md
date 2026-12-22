# zamankontrol.js — cerceve() (satır 1661)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  Çerçeve: üst şerit + alt durum çubuğu
// ---------------------------------------------------------------------
function cerceve(B)
{
    var g = B.ui.graphics();

    yer(g, 0, 0, W, H);
    B.g = g;

    g.shadow(8, 8, W - 16, H - 16, argb(0, 175), argb(0, 0), 12);
    g.rect(0, 0, W, H, argb(C_ARKA, 248));
    g.gradient(0, 0, W, 28, argb(0x1b1250, 255), argb(0x0a1030, 255));
    g.rect(0, 28, W, 1, argb(C_ALTIN, 255));
    g.rect(0, H - 22, W, 22, argb(0x04060f, 255));
    g.rect(0, H - 22, W, 1, argb(C_CIZGI, 255));
    g.text(B.tab === "ayar" ? "ZAMAN KONTROL  -  AYARLAR" : "ZAMAN KONTROL", 12, 10, argb(C_ALTIN, 255));
}
```
