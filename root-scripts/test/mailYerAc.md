# test.js — mailYerAc() (satır 694)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailYerAc(arr) {
    while (arr.length >= CONFIG.maxMail) {
        var idx = -1;
        for (var i = arr.length - 1; i >= 0; i--) {
            if (arr[i].kutu === "cop") { idx = i; break; }
        }
        if (idx < 0) {
            for (var j = arr.length - 1; j >= 0; j--) {
                if (arr[j].okundu) { idx = j; break; }
            }
        }
        if (idx < 0) idx = arr.length - 1;
        arr.splice(idx, 1);
    }
}
```
