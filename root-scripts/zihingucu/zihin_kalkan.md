# zihingucu.js — zihin_kalkan() (satır 2111)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihin_kalkan(c)
{
    var p = c.getSubject();

    if (!p) return;

    if (shieldOn(p)) lowerShield(p);
    else raiseShield(c, p);
}
```
