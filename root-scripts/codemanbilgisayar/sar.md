# codemanbilgisayar.js — sar() (satır 212)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// piksel genisligine gore satirlara bol
function sar(metin, px, maxSatir) {
    metin = str(metin).replace(/\r/g, "").replace(/\t/g, "  ");
    var paragraflar = metin.split("\n");
    var out = [];
    for (var i = 0; i < paragraflar.length; i++) {
        var kel = paragraflar[i].split(" ");
        var satir = "", sw = 0;
        for (var k = 0; k < kel.length; k++) {
            var w = kel[k];
            var ww = gen(w);
            while (ww > px) {
                if (satir) { out.push(satir); satir = ""; sw = 0; }
                var parca = "", pw = 0, j = 0;
                for (; j < w.length; j++) { var cw = kw(w.charAt(j)); if (pw + cw > px) break; pw += cw; parca += w.charAt(j); }
                if (!parca) { parca = w.charAt(0); j = 1; }
                out.push(parca); w = w.substring(j); ww = gen(w);
            }
            var ek = (satir ? 4 : 0) + ww;
            if (sw + ek <= px) { satir += (satir ? " " : "") + w; sw += ek; }
            else { out.push(satir); satir = w; sw = ww; }
        }
        out.push(satir);
        if (maxSatir && out.length > maxSatir) break;
    }
    if (maxSatir && out.length > maxSatir) {
        out = out.slice(0, maxSatir);
        out[maxSatir - 1] = kes(out[maxSatir - 1] + " ...", px);
    }
    return out;
}
```
