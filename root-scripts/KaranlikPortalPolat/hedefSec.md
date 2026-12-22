# KaranlikPortalPolat.js — hedefSec() (satır 1467)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefSec(c, p, indeks)
{
    var hedefler = hedefleriAl(c, p);
    var h = hedefler[indeks];

    if (!h) return;

    p.closeUI();
    portalAc(c, p, h);
}
```
