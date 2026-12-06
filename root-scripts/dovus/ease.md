# dovus.js — ease() (satır 418)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function ease(f, tip) {
    if (tip === "l") return f;
    if (tip === "o") return 1 - (1 - f) * (1 - f);
    if (tip === "i") return f * f;
    return yumusat(f);
}
```
