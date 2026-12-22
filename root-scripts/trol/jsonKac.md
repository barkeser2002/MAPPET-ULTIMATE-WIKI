# trol.js — jsonKac() (satır 128)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function jsonKac(metin)
{
    return String(metin)
        .replace(/\\/g, "\\\\")
        .replace(/"/g, "\\\"")
        .replace(/[\r\n\t]+/g, " ");
}
```
