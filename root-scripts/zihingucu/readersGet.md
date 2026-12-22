# zihingucu.js — readersGet() (satır 281)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- okuyanlar kaydi (hedef -> okuyanlar)
function readersGet(tname, now)
{
    var arr = jget("mz.readers." + tname) || [], out = [];

    for (var i = 0; i < arr.length; i++) if (arr[i].u > now) out.push(arr[i]);

    return out;
}
```
