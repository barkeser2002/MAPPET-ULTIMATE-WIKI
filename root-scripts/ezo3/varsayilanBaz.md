# ezo3.js — varsayilanBaz() (satır 454)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function varsayilanBaz(snbt) {
    var mm = /Name:"([^"]*)"/.exec(snbt);
    var model = mm ? String(mm[1]).toLowerCase() : "";
    var armX = model.indexOf("steve") >= 0 ? 6 : 5.5;

    var limbler = [];

    for (var i = 0; i < UZUV_SIRASI.length; i++) {
        var ad = UZUV_SIRASI[i];
        var p = ALEX_P[ad].slice();

        if (ad === "left_arm") p[0] = armX;
        if (ad === "right_arm") p[0] = -armX;

        limbler.push({
            ad: ad,
            p: p,
            r: null,
            s: null,
            ek: ad === "anchor" ? ["C:16777215"] : []
        });
    }

    var icerik = snbt.length > 2 ? snbt.substring(1) : "}";

    return {
        once: "{",
        sonra: icerik,
        size: "[0.6f,1.8f,0.6f]",
        limbler: limbler,
        virgul: icerik.charAt(0) !== "}"
    };
}
```
