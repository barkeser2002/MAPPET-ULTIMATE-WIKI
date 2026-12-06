# test.js — tarihStr() (satır 197)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function tarihStr() {
    try {
        var d = new Date();
        return ikiHane(d.getDate()) + "." + ikiHane(d.getMonth() + 1) + "." + d.getFullYear();
    } catch (e) {
        return "00.00.0000";
    }
}
```
