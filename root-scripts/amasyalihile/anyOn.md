# amasyalihile.js — anyOn() (satır 46)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
function anyOn(st)
{
    for (var i = 0; i < TOGGLES.length; i++)
    {
        if (on(st, TOGGLES[i])) return true;
    }

    return false;
}
```
