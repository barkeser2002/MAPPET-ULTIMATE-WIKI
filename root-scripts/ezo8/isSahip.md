# ezo8.js — isSahip() (satır 85)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function isSahip(e) {
    if (!e || typeof e.getName !== "function") return false;
    if (CONFIG.sahip === "") return true;
    return String(e.getName()) === CONFIG.sahip;
}
```
