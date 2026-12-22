# zamankontrol.js — ustAltCiz() (satır 1677)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function ustAltCiz(B)
{
    var k = B.ui.icon("close").id("kapat");

    yer(k, W - 25, 4, 20, 20);
    k.tooltip("Kapat", 0);

    var ayarda = B.tab === "ayar";

    dugme(B, ayarda ? "« Geri" : "Ayarlar", ayarda ? "a_git_ana" : "a_git_ayar", W - 96, 5, 66, 18, C_DUGME);

    var msg = sg(B, "zs_msg");

    ss(B, "zs_msg", "");

    etiket(B, msg === "" ? "§8Hazır." : kisalt(msg, 34), 8, H - 17, 190, C_YAZI);
    etiket(B, "Script Polat Tarafindan Yapildi Iyi Rpler!", W - 236, H - 17, 230, 0xff4444).labelAnchor(1, 0.5);
}
```
