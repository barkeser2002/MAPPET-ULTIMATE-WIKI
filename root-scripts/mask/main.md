# mask.js — main() (satır 1335)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- girisler
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    ensureGuard(c);
    render(c, p);
}
```
