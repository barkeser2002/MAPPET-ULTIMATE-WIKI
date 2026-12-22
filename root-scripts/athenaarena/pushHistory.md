# athenaarena.js — pushHistory() (satır 545)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function pushHistory(st, uid, entry)
{
    var key = NS + "h." + uid;
    var arr = jget(st, key, []);

    arr.unshift(entry);

    if (arr.length > CFG.maxHistory) arr = arr.slice(0, CFG.maxHistory);

    jset(st, key, arr);
}
```
