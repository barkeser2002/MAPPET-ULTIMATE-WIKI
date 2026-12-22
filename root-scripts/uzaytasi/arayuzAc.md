# uzaytasi.js — arayuzAc() (satır 2040)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   PANELİ KUR
// =====================================================================
function arayuzAc(c)
{
    var p = c.getSubject();
    var B = { c: c, p: p, ui: null, g: null };
    var tab = ayarMetin(p, "uz_tab");
    var gecerli = false;

    for (var i = 0; i < NAV.length; i++) if (NAV[i][0] === tab) gecerli = true;

    if (!gecerli) { tab = "ana"; ayarMetinYaz(p, "uz_tab", tab); }

    B.tab = tab;
    B.ui = mappet.createUI(c, "handler").background();

    cerceve(B);
    navCiz(B);
    ustAltCiz(B);

    if (tab === "ana") ekranAna(B);
    else if (tab === "yet") ekranYet(B);
    else if (tab === "portal") ekranPortal(B);
    else if (tab === "konum") ekranKonum(B);
    else ekranAyar(B);

    p.openUI(B.ui, true);
}
```
