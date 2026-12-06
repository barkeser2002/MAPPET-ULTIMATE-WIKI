# test.js — dosyaListe() (satır 1725)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaListe(p, st) {
    var arr = dosyalarAl(p);
    var out = [];
    var q = lk(st.fileAra);
    if (q) {
        for (var i = 0; i < arr.length; i++) {
            if (lk(arr[i].ad).indexOf(q) >= 0) out.push(arr[i]);
        }
    } else {
        out = dosyaCocuklar(p, st.fileFolder);
    }
    out.sort(function (a, b) {
        var af = a.tur === "folder" ? 0 : 1;
        var bf = b.tur === "folder" ? 0 : 1;
        if (af !== bf) return af - bf;
        return String(a.ad).toLowerCase() < String(b.ad).toLowerCase() ? -1 : 1;
    });
    return out;
}
```
