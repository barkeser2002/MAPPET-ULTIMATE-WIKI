# Titanpoweramasyali.js — logAdd() (satır 145)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function logAdd(st, kind, a, b, info)
{
    var arr = jget(st, NS + "log", []);

    arr.unshift({t: nowMs(), k: kind, a: a, b: b, i: info});

    if (arr.length > 20) arr = arr.slice(0, 20);

    jset(st, NS + "log", arr);
}
```
