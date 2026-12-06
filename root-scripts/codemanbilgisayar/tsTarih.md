# codemanbilgisayar.js — tsTarih() (satır 257)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- zaman ----------
function tsTarih(ts) {
    try { var d = new Date(Number(ts)); return ikiHane(d.getDate()) + "." + ikiHane(d.getMonth() + 1) + "." + d.getFullYear(); }
    catch (e) { return "--.--.----"; }
}
```
