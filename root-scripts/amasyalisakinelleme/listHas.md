# amasyalisakinelleme.js — listHas() (satır 1237)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function listHas(list, name, emptyMeansYes) {
    if (list.length === 0) {
        return emptyMeansYes;
    }

    var n = String(name).toLowerCase();

    for (var i = 0; i < list.length; i++) {
        if (String(list[i]).toLowerCase() === n) {
            return true;
        }
    }
    return false;
}
```
