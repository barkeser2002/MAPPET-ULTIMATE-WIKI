# test.js — trAscii() (satır 4267)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  SUNUCU HABERI EKLEME
// =====================================================================
function trAscii(s) {
    s = String(s === null || s === undefined ? "" : s);
    var out = "";
    for (var i = 0; i < s.length; i++) {
        var ch = s.charAt(i);
        var code = s.charCodeAt(i);
        if (code === 231) ch = "c";
        else if (code === 199) ch = "C";
        else if (code === 287) ch = "g";
        else if (code === 286) ch = "G";
        else if (code === 305) ch = "i";
        else if (code === 304) ch = "I";
        else if (code === 246) ch = "o";
        else if (code === 214) ch = "O";
        else if (code === 351) ch = "s";
        else if (code === 350) ch = "S";
        else if (code === 252) ch = "u";
        else if (code === 220) ch = "U";
        out += ch;
    }
    return out;
}
```
