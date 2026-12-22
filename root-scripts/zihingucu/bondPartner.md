# zihingucu.js — bondPartner() (satır 535)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- zihin bagi
function bondPartner(c, p)
{
    var n = bondName(p);

    return n.length > 0 ? c.getServer().getPlayer(n) : null;
}
```
