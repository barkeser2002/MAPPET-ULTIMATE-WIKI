# athenaarena.js — act_dl() (satır 1964)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- islemler
function act_dl(X, a)
{
    if (!X.staff) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    if (a[1] === "clear") delete X.v["in"].dq;

    X.v.pn.dlog = 0;
}
```
