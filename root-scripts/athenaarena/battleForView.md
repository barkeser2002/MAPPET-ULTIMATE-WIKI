# athenaarena.js — battleForView() (satır 1042)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function battleForView(X)
{
    if (X.v.spec) return jget(X.st, NS + "b." + X.v.bid, null);

    return curBattle(X.st, X.uid);
}
```
