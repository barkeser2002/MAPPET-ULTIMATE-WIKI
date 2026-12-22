# KaranlikPortalPolat.js — duzenleyebilirMi() (satır 281)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function duzenleyebilirMi(c, p)
{
    if (sahipMi(c, p)) return true;
    if (statikYetkili(p.getName())) return true;

    var r = yetkiBul(c, p.getName());

    return !!(r && r.duzenle);
}
```
