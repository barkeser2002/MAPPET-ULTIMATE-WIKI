# codemanbilgisayar.js — kes() (satır 198)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// piksel genisligine sigacak sekilde kisalt
function kes(s, px) {
    s = str(s).replace(/[\r\n\t]+/g, " ");
    if (px <= 0) return "";
    if (gen(s) <= px) return s;
    var w = gen("..");
    var out = "";
    for (var i = 0; i < s.length; i++) {
        var c = kw(s.charAt(i));
        if (w + c > px) break;
        w += c; out += s.charAt(i);
    }
    return out.replace(/\s+$/, "") + "..";
}
```
