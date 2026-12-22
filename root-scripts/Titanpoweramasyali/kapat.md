# Titanpoweramasyali.js — kapat() (satır 237)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function kapat(c)
{
    var p = c.getSubject();

    if (yetkiKontrol(c, p)) toggleTo(c, p, false);
}
```
