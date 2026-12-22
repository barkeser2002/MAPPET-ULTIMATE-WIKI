# thanosay.js — numIn() (satır 1249)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function numIn(X, id, def)
{
    var n = X.v["in"][id];

    return (n === undefined) ? def : Math.round(Number(n));
}
```
