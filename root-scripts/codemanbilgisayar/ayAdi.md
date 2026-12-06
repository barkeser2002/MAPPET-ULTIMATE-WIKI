# codemanbilgisayar.js — ayAdi() (satır 284)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayAdi(ts) {
    var a = ["Ocak", "Subat", "Mart", "Nisan", "Mayis", "Haziran", "Temmuz", "Agustos", "Eylul", "Ekim", "Kasim", "Aralik"];
    try { return a[new Date(Number(ts)).getMonth()]; } catch (e) { return ""; }
}
```
