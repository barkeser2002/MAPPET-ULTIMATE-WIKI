# test.js — saveJSON() (satır 382)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveJSON(k, v) {
    try { setStr(k, JSON.stringify(v)); } catch (e) {}
}
```
