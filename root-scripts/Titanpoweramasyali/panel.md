# Titanpoweramasyali.js — panel() (satır 915)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- panel
function panel(c)
{
    var p = c.getSubject();

    if (!yetkiKontrol(c, p)) return;

    render(c, p);
}
```
