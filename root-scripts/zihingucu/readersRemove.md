# zihingucu.js — readersRemove() (satır 300)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function readersRemove(tname, rname, now)
{
    var arr = readersGet(tname, now), out = [];

    for (var i = 0; i < arr.length; i++) if (arr[i].n !== rname) out.push(arr[i]);

    jset("mz.readers." + tname, out);
}
```
