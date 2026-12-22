# zamankontrol.js — arayuzAc() (satır 1868)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   PANELİ KUR
// =====================================================================
function arayuzAc(c)
{
    var p = c.getSubject();
    var B = { c: c, p: p, ui: null, g: null, dunya: p.getWorld() };
    var tab = ayarMetin(p, "zs_tab");

    if (tab !== "ayar") tab = "ana";

    B.tab = tab;
    B.ui = mappet.createUI(c, "handler").background();

    cerceve(B);
    ustAltCiz(B);

    if (tab === "ayar") ekranAyar(B);
    else ekranAna(B);

    p.openUI(B.ui, true);
}
```
