# amasyalihile.js — boot() (satır 66)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
function boot(c)
{
    var p = c.getPlayer();

    if (!p) return;

    for (var i = 0; i < TOGGLES.length; i++)
    {
        if (on(p.getStates(), TOGGLES[i])) applyChange(c, p, TOGGLES[i]);
    }
}
```
