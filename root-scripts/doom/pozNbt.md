# doom.js — pozNbt() (satır 2013)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Pozu morph NBT metnine cevirir (pozAd "" = morph'un kendi durusu)
function pozNbt(pozAd, gecis, egri)
{
    var pr = animHazirla();

    if (!pr) return null;

    var poz = POZ[pozAd] || {}, parca = [];

    for (var i = 0; i < pr.sira.length; i++)
    {
        var ad = pr.sira[i], esas = pr.kemik[ad], ek = poz[ad];

        if (!ek) { parca.push(ad + ":{" + esas + "}"); continue; }

        // Kemigin P disindaki alanlari (C, G, S ...) korunur; P ve R pozdan gelir
        var digeri = esas.replace(/,?P:\[[^\]]*\]/, "").replace(/,?R:\[[^\]]*\]/, "").replace(/^,/, "");
        var p0 = temelP(esas), dp = ek.P || [0, 0, 0];
        var alan = ["P:" + listeYaz([p0[0] + dp[0], p0[1] + dp[1], p0[2] + dp[2]])];

        if (ek.R) alan.push("R:" + listeYaz(ek.R));
        if (digeri) alan.push(digeri);

        parca.push(ad + ":{" + alan.join(",") + "}");
    }

    var on = pr.on.replace(pr.anim, ""), arka = pr.arka.replace(pr.anim, "");
    var anim = "Animation:{Interp:" + (egri || 21) + ",Animates:1b,Duration:" + Math.max(1, gecis || 6) + "}";
    var metin = on + "Poses:{" + parca.join(",") + "}" + arka;

    // Animation alani kok morph'ta en basa yazilir (morph "{" ile baslar)
    metin = metin.replace(/^\{,/, "{");

    return "{" + anim + (metin === "{}" ? "" : ",") + metin.substring(1);
}
```
