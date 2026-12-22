# zihintasi.js — kullan() (satır 338)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  G\u00dc\u00c7LER\u0130N KULLANIMI
// ---------------------------------------------------------------------
function kullan(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        gucKullan(c, p, ayarOku(p.getStates()).sel);
    }
    catch (err) { hataGoster(c, "kullan", err); }
}
```
