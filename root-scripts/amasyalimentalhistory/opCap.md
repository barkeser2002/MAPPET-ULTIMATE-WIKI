# amasyalimentalhistory.js — opCap() (satır 845)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function opCap(op) { var v = Number(PS(op).getNumber("mh_cap")); return (v >= 1 && v <= 3) ? v : 3; }
```
