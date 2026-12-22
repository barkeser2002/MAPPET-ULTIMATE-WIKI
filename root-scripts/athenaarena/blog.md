# athenaarena.js — blog() (satır 304)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- savas mantigi
function blog(B, text, color)
{
    B.log.push({m: text, c: color || "w"});

    if (B.log.length > 40) B.log = B.log.slice(B.log.length - 40);
}
```
