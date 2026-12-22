# ezo7.js — isSahip() (satır 95)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function isSahip(e) {
    if (!e || typeof e.getName !== "function") return false;
    if (CONFIG.sahip === "") return true;
    return String(e.getName()) === CONFIG.sahip;
}
```
