# asdasdasdad.js — ustAltCiz() (satır 843)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function ustAltCiz(B) {
    var k = B.ui.icon("close").id("kapat");
    yer(k, W - 25, 4, 20, 20);
    k.tooltip("Kapat", 0);
    var msg = metin(PS(B.p).getString("kr_msg"));
    PS(B.p).setString("kr_msg", "");
    etiket(B, msg === "" ? "§8Hazır." : msg, 8, H - 17, W - 16, C_YAZI);
}
```
