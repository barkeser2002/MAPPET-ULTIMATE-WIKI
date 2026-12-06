# codemanbilgisayar.js — gunAdi() (satır 280)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function gunAdi(ts) {
    var g = ["Pazar", "Pazartesi", "Sali", "Carsamba", "Persembe", "Cuma", "Cumartesi"];
    try { return g[new Date(Number(ts)).getDay()]; } catch (e) { return ""; }
}
```
