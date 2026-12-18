# doom.js — kullan() (satır 3144)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function kullan(c, p, y, asagi)
{
    var r = hazirla(c, p, asagi);

    if (!r) return;

    var cdOnce = r.cd[y.id], aktifOnce = yetAktif(r, y.id);

    try { YF[y.id](c, p, r, y, asagi); }
    catch (err) { hataYaz(y.id, err); }

    try { animYetenek(p, r, y.id, cdOnce, aktifOnce); } catch (e2) { hataYaz("animYetenek", e2); }
}
```
