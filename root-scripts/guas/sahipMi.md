# guas.js — sahipMi() (satır 8)

[← guas.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahipMi(e) {
    return e && typeof e.getName === "function" &&
        String(e.getName()) === CONFIG.oyuncu;
}
```
