# test.js — sar() (satır 254)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function sar(metin, maxKar, maxSatir) {
    metin = String(metin === null || metin === undefined ? "" : metin).replace(/\r/g, "");
    var parcalar = metin.split("\n");
    var out = [];
    for (var i = 0; i < parcalar.length; i++) {
        var par = parcalar[i];
        if (!par) { out.push(""); continue; }
        var kelimeler = par.split(" ");
        var satir = "";
        for (var k = 0; k < kelimeler.length; k++) {
            var kel = kelimeler[k];
            if (!kel) continue;
            while (kel.length > maxKar) {
                if (satir) { out.push(satir); satir = ""; }
                out.push(kel.substring(0, maxKar));
                kel = kel.substring(maxKar);
            }
            if (!satir) satir = kel;
            else if ((satir + " " + kel).length <= maxKar) satir += " " + kel;
            else { out.push(satir); satir = kel; }
        }
        if (satir) out.push(satir);
    }
    if (maxSatir && maxSatir > 0 && out.length > maxSatir) {
        out = out.slice(0, maxSatir);
        out[maxSatir - 1] = kisalt(out[maxSatir - 1], maxKar);
    }
    return out;
}
```
