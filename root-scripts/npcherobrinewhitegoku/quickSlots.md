# npcherobrinewhitegoku.js — quickSlots() (satır 890)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function quickSlots(data) {
    var defaults = ["follow", "rally", "hold"];
    var result = defaults.slice();
    for (var i = 0; i < result.length; i++) {
        if (data.quick && QUICK.indexOf(data.quick[i]) >= 0) result[i] = data.quick[i];
    }
    return result;
}
```
