# VoidMultitoolPolat.js — kumKonuldu() (satır 549)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  İSTEĞE BAĞLI: "On Block Placed" tetikleyicisi (daha kesin algılama)
// ---------------------------------------------------
function kumKonuldu(c)
{
    var blok = c.getValue("block");

    if (blok === null || blok === undefined)
    {
        return;
    }

    var b = String(blok);

    // "minecraft:sandstone" ile karışmasın diye tam eşleşme (ya da "[...]" ekli)
    if (b !== BLOK_ID && b.indexOf(BLOK_ID + "[") !== 0)
    {
        return;
    }

    var yerlestiren = c.getSubject();

    // Blok dünyaya tam otursun diye 2 tick sonra bak
    c.scheduleScript(2, function (ctx)
    {
        konulanYereIsinla(ctx, yerlestiren);
    });
}
```
