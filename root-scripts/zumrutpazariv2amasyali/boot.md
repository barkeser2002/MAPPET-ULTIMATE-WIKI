# zumrutpazariv2amasyali.js — boot() (satır 578)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function boot(c)
{
    var p = c.getPlayer();

    if (!p) return;

    sweepExpired(c);
    claimPending(c, p);
}
```
