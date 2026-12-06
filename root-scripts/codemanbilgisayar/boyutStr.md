# codemanbilgisayar.js — boyutStr() (satır 295)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function boyutStr(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + " B";
    return (Math.round(n / 102.4) / 10) + " KB";
}
```
