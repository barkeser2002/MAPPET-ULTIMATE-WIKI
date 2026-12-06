# codemanbilgisayar.js — buyukGen() (satır 1609)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function buyukGen(s, k) {
    var w = 0;
    for (var i = 0; i < s.length; i++) { var d = RAKAM[s.charAt(i)]; w += ((d ? d[0].length : 3) + 1) * k; }
    return w - k;
}
```
