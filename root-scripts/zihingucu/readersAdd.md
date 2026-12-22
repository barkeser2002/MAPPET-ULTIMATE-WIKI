# zihingucu.js — readersAdd() (satır 290)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function readersAdd(target, reader, until, now)
{
    var arr = readersGet(nm(target), now), rn = nm(reader), out = [];

    for (var i = 0; i < arr.length; i++) if (arr[i].n !== rn) out.push(arr[i]);

    out.push({ n: rn, p: powerOf(reader), u: until });
    jset("mz.readers." + nm(target), out);
}
```
