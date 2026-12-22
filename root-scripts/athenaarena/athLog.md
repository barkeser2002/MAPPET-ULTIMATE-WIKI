# athenaarena.js — athLog() (satır 216)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function athLog(st, text)
{
    var arr = jget(st, ATH + "wl", []);

    arr.unshift({t: nowMs(), m: text});

    if (arr.length > 25) arr = arr.slice(0, 25);

    jset(st, ATH + "wl", arr);
}
```
