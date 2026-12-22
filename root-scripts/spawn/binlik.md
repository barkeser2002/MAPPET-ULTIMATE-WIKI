# spawn.js — binlik() (satır 103)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function binlik(n)
{
    var s = String(Math.max(0, Math.floor(n)));

    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
```
