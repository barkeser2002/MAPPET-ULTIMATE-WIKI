# doom.js — kullan() (satır 1054)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function kullan(c, p, y, asagi)
{
    var r = hazirla(c, p, asagi);

    if (!r) return;

    try { YF[y.id](c, p, r, y, asagi); }
    catch (err) { hataYaz(y.id, err); }
}
```
