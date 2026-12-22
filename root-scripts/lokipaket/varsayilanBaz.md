# lokipaket.js — varsayilanBaz() (satır 301)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Morph'ta CustomPose yoksa Alex/Steve varsayilanindan bir taban kurar
function varsayilanBaz(snbt)
{
    var mm = /Name:"([^"]*)"/.exec(snbt);
    var model = mm ? kucuk(mm[1]) : "";
    var armX = (model.indexOf("steve") >= 0) ? 6 : 5.5;
    var limbler = [];

    for (var i = 0; i < UZUV_SIRASI.length; i++)
    {
        var ad = UZUV_SIRASI[i];
        var p = ALEX_P[ad].slice();

        if (ad === "left_arm") p[0] = armX;
        if (ad === "right_arm") p[0] = -armX;

        limbler.push({ ad: ad, p: p, r: null, ek: (ad === "anchor") ? ["C:16777215"] : [] });
    }

    var icerik = snbt.length > 2 ? snbt.substring(1) : "}";

    return { once: "{", sonra: icerik, size: "[0.6f,1.8f,0.6f]", limbler: limbler, virgul: icerik.charAt(0) !== "}" };
}
```
