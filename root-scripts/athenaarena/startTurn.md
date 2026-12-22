# athenaarena.js — startTurn() (satır 313)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function startTurn(B, side)
{
    var F = B[side];

    F.en = Math.min(100, F.en + 10);

    if (F.sp > 0) F.sp--;

    F.df = 0;
}
```
