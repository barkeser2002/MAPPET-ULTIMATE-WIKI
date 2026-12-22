# uzaytasi.js — ustAltCiz() (satır 1742)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ustAltCiz(B)
{
    var k = B.ui.icon("close").id("kapat");

    yer(k, W - 25, 4, 20, 20);
    k.tooltip("Kapat", 0);

    var msg = sg(B, "uz_msg");

    ss(B, "uz_msg", "");

    etiket(B, msg === "" ? "§8Hazır." : msg, 8, H - 17, W - 16, C_YAZI);
}
```
