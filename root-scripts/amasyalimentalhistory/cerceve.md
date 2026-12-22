# amasyalimentalhistory.js — cerceve() (satır 1341)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function cerceve(B)
{
    var g = B.ui.graphics();

    yer(g, 0, 0, W, H);
    B.g = g;

    g.shadow(8, 8, W - 16, H - 16, argb(0, 175), argb(0, 0), 12);
    g.rect(0, 0, W, H, argb(C_ARKA, 248));
    g.gradient(0, 0, W, 28, argb(0x2a1055, 255), argb(0x0d0a22, 255));
    g.rect(0, 28, W, 1, argb(C_MOR, 255));
    g.rect(0, H - 22, W, 22, argb(0x06040c, 255));
    g.rect(0, H - 22, W, 1, argb(C_CIZGI, 255));

    if (B.mod === "m")
    {
        g.rect(0, 29, SB, H - 51, argb(C_YAN, 255));
        g.rect(SB, 29, 1, H - 51, argb(C_CIZGI, 255));
        g.text("HAFIZA MAKİNESİ", 12, 10, argb(C_MOR, 255));
        g.text("Mental History", 118, 10, argb(C_SOLUK, 255));
    }
    else
    {
        g.text("KARAKTER ANI DEFTERİ", 12, 10, argb(C_MOR, 255));
        g.text("Mental History", 150, 10, argb(C_SOLUK, 255));
    }
}
```
