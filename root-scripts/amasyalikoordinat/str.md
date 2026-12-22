# amasyalikoordinat.js — str() (satır 75)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
function str(st, key) {
    var s = String(st.getString(key));
    return (s === "null" || s === "undefined") ? "" : s;
}
```
