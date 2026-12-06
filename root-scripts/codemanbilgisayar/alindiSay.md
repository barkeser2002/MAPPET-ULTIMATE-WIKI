# codemanbilgisayar.js — alindiSay() (satır 1150)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function alindiSay(m) {
    if (!m.alindi || typeof m.alindi !== "object") return 0;
    var n = 0;
    for (var k in m.alindi) if (m.alindi.hasOwnProperty(k)) n++;
    return n;
}
```
