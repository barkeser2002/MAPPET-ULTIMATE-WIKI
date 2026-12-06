# test.js — getStr() (satır 326)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function getStr(k) {
    try {
        if (!SUNUCU) return "";
        k = String(k);
        var n = 0;
        try { n = Math.floor(Number(SUNUCU.getNumber(k + "__n"))); } catch (e) { n = 0; }
        if (n > 0) {
            var s = "";
            for (var i = 0; i < n; i++) {
                var par = SUNUCU.getString(k + "__" + i);
                if (par) s += String(par);
            }
            return s;
        }
        var v = SUNUCU.getString(k);
        return (v === null || v === undefined) ? "" : String(v);
    } catch (e) { return ""; }
}
```
