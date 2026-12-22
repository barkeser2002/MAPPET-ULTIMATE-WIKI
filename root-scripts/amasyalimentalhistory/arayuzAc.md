# amasyalimentalhistory.js — arayuzAc() (satır 2020)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   PANELİ KUR
// =====================================================================
function arayuzAc(c)
{
    var p = c.getSubject();
    var B = { c: c, p: p, ui: null, g: null, mod: metin(PS(p).getString("mh_mod")) === "a" ? "a" : "m" };

    if (B.mod === "m")
    {
        var tab = metin(PS(p).getString("mh_tab"));
        var ok = false;

        for (var i = 0; i < NAV.length; i++) if (NAV[i][0] === tab) ok = true;

        if (!ok) { tab = "bag"; PS(p).setString("mh_tab", tab); }

        B.tab = tab;
    }
    else B.tab = "defter";

    B.ui = mappet.createUI(c, "mhH").background();
    PS(p).setNumber("mh_ac_t", simdi());

    cerceve(B);

    if (B.mod === "m") navCiz(B);

    ustAltCiz(B);

    if (B.mod === "a") ekranDefter(B);
    else if (B.tab === "bag") ekranBag(B);
    else if (B.tab === "film") ekranFilm(B);
    else if (B.tab === "dosya") ekranDosya(B);
    else if (B.tab === "ani") ekranAni(B);
    else if (B.tab === "mud") ekranMud(B);
    else if (B.tab === "arsiv") ekranArsiv(B);
    else ekranAyar(B);

    p.openUI(B.ui, true);
}
```
