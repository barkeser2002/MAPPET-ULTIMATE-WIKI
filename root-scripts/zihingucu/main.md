# zihingucu.js — main() (satır 2084)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- giris noktalari
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    if (shieldOn(p) || bondName(p).length > 0) ensureLoop(c, p);

    render(c, p, 0);
}
```
