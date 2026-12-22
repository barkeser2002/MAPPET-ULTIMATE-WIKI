# guctasi.js — without() (satır 115)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function without(arr, x)
{
    var out = [];

    for (var i = 0; i < arr.length; i++)
    {
        if (arr[i] !== x) out.push(arr[i]);
    }

    return out;
}
```
