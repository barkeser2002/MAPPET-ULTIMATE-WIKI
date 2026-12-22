# skull.js — main() (satır 937)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    ensureRunning(c, p);
    render(c, p, 0);
}
```
