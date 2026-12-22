# eldrixkorku.js — sahne_koptu() (satır 2175)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahne_koptu(ui, i, n, tohum, metin)
{
    var satirlar = kirp(metin) !== ""
        ? metinSatirlari(metin, "")
        : ["Internal Exception: java.io.IOException:", "An existing connection was forcibly closed by the remote host"];

    metinliSahne(ui, [0x2A1A10, 0x120A06], T("Bağlantı Kesildi", "Connection Lost"), satirlar, T("Sunucu Listesine Dön", "Back to server list"));
}
```
