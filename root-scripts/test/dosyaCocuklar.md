# test.js — dosyaCocuklar() (satır 540)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaCocuklar(p, parent) {
    var arr = dosyalarAl(p);
    var out = [];
    for (var i = 0; i < arr.length; i++) {
        if (String(arr[i].parent || "") === String(parent || "")) out.push(arr[i]);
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
