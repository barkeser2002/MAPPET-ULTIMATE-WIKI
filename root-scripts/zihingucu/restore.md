# zihingucu.js — restore() (satır 2160)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function restore(c)
{
    var p = c.getSubject();

    if (p && (shieldOn(p) || bondName(p).length > 0)) ensureLoop(c, p);
}
```
