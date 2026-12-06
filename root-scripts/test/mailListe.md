# test.js — mailListe() (satır 1550)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailListe(p, st) {
    var arr = maillerAl(p);
    var out = [];
    for (var i = 0; i < arr.length; i++) {
        if (st.mailTab === "gelen" && arr[i].kutu === "gelen") out.push(arr[i]);
        else if (st.mailTab === "giden" && arr[i].kutu === "giden") out.push(arr[i]);
        else if (st.mailTab === "cop" && arr[i].kutu === "cop") out.push(arr[i]);
    }
    out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    return out;
}
```
