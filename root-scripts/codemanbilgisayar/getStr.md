# codemanbilgisayar.js — getStr() (satır 339)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function getStr(k) {
    try {
        if (!SUNUCU) return "";
        k = String(k);
        var n = 0;
        if (SUNUCU.has(k + "__n")) n = Math.floor(Number(SUNUCU.getNumber(k + "__n")));
        if (n > 0) {
            var s = "";
            for (var i = 0; i < n; i++) s += str(SUNUCU.getString(k + "__" + i));
            return s;
        }
        if (!SUNUCU.has(k)) return "";
        return str(SUNUCU.getString(k));
    } catch (e) { return ""; }
}
```
