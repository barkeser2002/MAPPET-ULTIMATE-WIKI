# spawnpelerin.js — kullan() (satır 408)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GUC KULLANIMI
// ---------------------------------------------------------------------
function kullan(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        gucKullan(c, p);
    }
    catch (err) { hataGoster(c, "kullan", err); }
}
```
