# test.js — uid() (satır 216)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function uid(prefix) {
    UID_SAYAC++;
    return String(prefix || "id") + "_" + nowMs() + "_" + UID_SAYAC + "_" + Math.floor(Math.random() * 9999);
}
```
