# DwayneItem.js — durumYaz() (satır 328)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  TIKLAMA
// ---------------------------------------------------
function durumYaz(ctx, mesaj, basarili)
{
    try
    {
        var d = ctx.get("durum");

        d.label(mesaj);
        d.color(basarili ? 0x55ff55 : 0xff5555);
    }
    catch (err) {}
}
```
