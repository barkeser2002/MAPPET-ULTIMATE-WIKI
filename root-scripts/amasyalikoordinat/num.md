# amasyalikoordinat.js — num() (satır 80)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
function num(st, key, def) {
    return st.has(key) ? Number(st.getNumber(key)) : def;
}
```
