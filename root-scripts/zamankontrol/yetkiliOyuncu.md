# zamankontrol.js — yetkiliOyuncu() (satır 2206)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- isteğe bağlı hızlı tuşlar ----
function yetkiliOyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer() && yetkiliMi(c, p)) ? p : null;
}
```
