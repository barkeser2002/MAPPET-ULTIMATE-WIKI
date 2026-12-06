# codemanbilgisayar.js — gen() (satır 187)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function gen(s) {
    s = str(s);
    var w = 0;
    for (var i = 0; i < s.length; i++) {
        var ch = s.charAt(i);
        if (ch === "§") { i++; continue; }
        w += kw(ch);
    }
    return w;
}
```
