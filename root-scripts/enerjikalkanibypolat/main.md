# enerjikalkanibypolat.js — main() (satır 55)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------- ANA FONKSİYON (aç / kapat) ----------------------
function main(c) {
    try { _main(c); }
    catch (e) { c.getSubject().send("§c[kalkan hata] " + e + " (satir " + e.lineNumber + ")"); }
}
```
