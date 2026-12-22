# zihingucu.js — zihin_oku() (satır 2095)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihin_oku(c)
{
    var p = c.getSubject();

    if (!p) return;

    startRead(c, p, aimEntity(c, p));
}
```
