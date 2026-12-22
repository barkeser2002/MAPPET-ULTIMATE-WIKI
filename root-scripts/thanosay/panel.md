# thanosay.js — panel() (satır 1334)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function panel(c)
{
    var p = c.getSubject();

    if (!yetki(c, p)) return;

    render(c, p);
}
```
