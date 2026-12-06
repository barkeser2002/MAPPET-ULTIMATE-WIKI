# codemanskilltree.js — sarmala() (satır 831)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function sarmala(s, maxW, maxSatir) {
    var kel = String(s).split(" "), satir = [], cur = "";
    for (var i = 0; i < kel.length; i++) {
        var dene = cur ? cur + " " + kel[i] : kel[i];
        if (mGen(dene) <= maxW) cur = dene;
        else { if (cur) satir.push(cur); cur = kirpMetin(kel[i], maxW); }
    }
    if (cur) satir.push(cur);
    if (satir.length > maxSatir) {
        satir = satir.slice(0, maxSatir);
        satir[maxSatir - 1] = kirpMetin(satir[maxSatir - 1] + " ..", maxW);
    }
    return satir;
}
```
