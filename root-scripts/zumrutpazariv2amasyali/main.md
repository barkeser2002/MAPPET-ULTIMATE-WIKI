# zumrutpazariv2amasyali.js — main() (satır 567)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- giris noktalari
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    sweepExpired(c);
    claimPending(c, p);
    render(c, p);
}
```
