# athenaarena.js — rankedStats() (satır 1491)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function rankedStats(st)
{
    var all = scan(st, NS + "s.");

    all.sort(function (a, b) { return b.r - a.r; });

    return all;
}
```
