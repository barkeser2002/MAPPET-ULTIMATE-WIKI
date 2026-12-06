# test.js — dosyaBoyutStr() (satır 624)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaBoyutStr(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + " B";
    return (Math.round(n / 102.4) / 10) + " KB";
}
```
