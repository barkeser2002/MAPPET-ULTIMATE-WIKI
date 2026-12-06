# codemanbilgisayar.js — yerAc() (satır 895)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function yerAc(arr, max) {
    max = max || CONFIG.maxMail;
    var guard = 0;
    while (arr.length >= max && guard++ < 50) {
        var idx = -1, i;
        for (i = arr.length - 1; i >= 0 && idx < 0; i--) if (arr[i].kutu === "cop" && !korunmali(arr[i])) idx = i;
        for (i = arr.length - 1; i >= 0 && idx < 0; i--) if (arr[i].okundu && !arr[i].yildiz && arr[i].kutu !== "taslak" && !korunmali(arr[i])) idx = i;
        for (i = arr.length - 1; i >= 0 && idx < 0; i--) if (!korunmali(arr[i]) && arr[i].kutu !== "taslak") idx = i;
        if (idx < 0) return false;
        arr.splice(idx, 1);
    }
    return arr.length < max;
}
```
