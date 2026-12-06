# test.js — dosyalarAl() (satır 502)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyalarAl(p) {
    oyuncuHazirla(p);
    var key = "pc_files_" + lk(pName(p));
    var arr = loadJSON(key, null);
    if (!arr || Object.prototype.toString.call(arr) !== "[object Array]") arr = varsayilanDosyalar();
    var degisti = false;
    for (var i = 0; i < arr.length; i++) {
        var f = arr[i];
        var id0 = f ? f.id : null;
        var tur0 = f ? f.tur : null;
        var ad0 = f ? f.ad : null;
        var par0 = f ? f.parent : null;
        var ic0 = f ? f.icerik : null;
        var tar0 = f ? f.tarih : null;
        var ts0 = f ? f.ts : null;
        var nf = dosyaNormalize(f, i);
        if (!nf) { arr.splice(i, 1); i--; degisti = true; continue; }
        arr[i] = nf;
        if (id0 !== nf.id || tur0 !== nf.tur || ad0 !== nf.ad || par0 !== nf.parent || ic0 !== nf.icerik || tar0 !== nf.tarih || ts0 !== nf.ts) degisti = true;
    }
    if (degisti) saveJSON(key, arr);
    return arr;
}
```
