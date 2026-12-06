# codemanbilgisayar.js — trAscii() (satır 172)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function trAscii(s) {
    s = str(s);
    var m = { 231: "c", 199: "C", 287: "g", 286: "G", 305: "i", 304: "I", 246: "o", 214: "O", 351: "s", 350: "S", 252: "u", 220: "U" };
    var out = "";
    for (var i = 0; i < s.length; i++) { var k = s.charCodeAt(i); out += m[k] ? m[k] : s.charAt(i); }
    return out;
}
```
