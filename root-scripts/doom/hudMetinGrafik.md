# doom.js — hudMetinGrafik() (satır 753)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Resimli HUD'da yazi alani: baslik ve cubuklar plakada, burada sayilar, ucus ve yetenekler
function hudMetinGrafik(r)
{
    var bas = "\u00a7bTech \u00a7f" + Math.floor(r.tech) + "  \u00a7aMagic \u00a7f" + Math.floor(r.magic);

    if (r.ucus) bas += "  \u00a77Ucus \u00a7b" + (r.ucusKademe + 1) + "/3";

    return [bas].concat(yetenekSatirlari(r)).join("\n");
}
```
