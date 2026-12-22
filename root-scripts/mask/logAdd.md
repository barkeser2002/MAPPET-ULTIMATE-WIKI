# mask.js — logAdd() (satır 312)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function logAdd(st, kind, by, tg, note)
{
    var arr = jget(st, NS + "log", []);

    arr.unshift({t: nowMs(), k: kind, by: by, tg: tg, n: note});

    if (arr.length > 50) arr = arr.slice(0, 50);

    jset(st, NS + "log", arr);
}
```
