# enerjikalkanibypolat.js — scriptAdiBul() (satır 82)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------- AÇ ----------------------
function scriptAdiBul(c) {
    if (SCRIPT_ADI != "") return SCRIPT_ADI;
    try {
        var n = c.getScript();
        if (n != null && ("" + n) != "") return "" + n;
    } catch (e) {}
    return "";
}
```
