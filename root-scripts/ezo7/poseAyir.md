# ezo7.js — poseAyir() (satır 404)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function poseAyir(snbt) {
    var ci = snbt.indexOf("CustomPose:{");

    if (ci < 0) return null;

    var ac = ci + "CustomPose:".length;
    var kp = eslestir(snbt, ac);

    if (kp < 0) return null;

    var ic = snbt.substring(ac + 1, kp);
    var sm = /Size:\[[^\]]*\]/.exec(ic);

    var size = sm ?
        sm[0].substring(5) :
        "[0.6f,1.8f,0.6f]";

    var sonuc = {
        once: snbt.substring(0, ci),
        sonra: snbt.substring(kp + 1),
        size: size,
        limbler: [],
        virgul: false
    };

    var pi = ic.indexOf("Poses:{");

    if (pi < 0) return sonuc;

    var pac = pi + "Poses:".length;
    var pkp = eslestir(ic, pac);

    if (pkp < 0) return sonuc;

    var pic = ic.substring(pac + 1, pkp);
    var i = 0;

    while (i < pic.length) {
        var kolon = pic.indexOf(":", i);

        if (kolon < 0) break;

        var ad = pic.substring(i, kolon).replace(/^[\s,]+|\s+$/g, "");
        var acik = pic.indexOf("{", kolon);

        if (acik < 0) break;

        var kapa = eslestir(pic, acik);

        if (kapa < 0) break;

        sonuc.limbler.push(
            uzuvAyristir(ad, pic.substring(acik + 1, kapa))
        );

        i = kapa + 1;
    }

    return sonuc;
}
```
