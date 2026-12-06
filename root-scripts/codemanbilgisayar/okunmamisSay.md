# codemanbilgisayar.js — okunmamisSay() (satır 909)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function okunmamisSay(p) {
    var arr = benimKutu(p), n = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i].kutu === "gelen" && !arr[i].okundu) n++;
    return n;
}
```
