# test.js — ss() (satır 386)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function ss(p, k, v) {
    try {
        var s = p.getStates();
        if (typeof v === "number") s.setNumber(k, v);
        else s.setString(k, String(v));
    } catch (e) {}
}
```
