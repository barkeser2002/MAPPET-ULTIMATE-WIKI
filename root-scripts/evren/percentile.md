# evren.js — percentile() (satır 195)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function percentile(arr, q)
{
    var a = arr.slice().sort(function (x, y) { return x - y; });

    return a[clamp(Math.floor(q * a.length), 0, a.length - 1)];
}
```
