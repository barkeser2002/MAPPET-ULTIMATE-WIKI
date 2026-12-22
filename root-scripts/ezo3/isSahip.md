# ezo3.js — isSahip() (satır 81)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function isSahip(e) {
    if (!e || typeof e.getName !== "function") return false;
    if (CONFIG.sahip === "") return true;
    return String(e.getName()) === CONFIG.sahip;
}
```
