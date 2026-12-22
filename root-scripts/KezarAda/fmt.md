# KezarAda.js — fmt() (satır 905)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function fmt(n)
{
    n = Number(n);
    if (isNaN(n)) n = 0;
    return String(Math.round(n * 1000) / 1000);
}
```
