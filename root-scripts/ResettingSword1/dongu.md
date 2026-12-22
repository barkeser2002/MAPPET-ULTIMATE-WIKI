# ResettingSword1.js — dongu() (satır 204)

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  OTOMATİK SARMA DÖNGÜSÜ
// ---------------------------------------------------
function dongu(c, adlar, tetikAd)
{
    var server = c.getServer();
    var kalan = [];

    for (var i = 0; i < adlar.length; i++)
    {
        var p = server.getPlayer(adlar[i]);

        if (!p) continue;   // oyundan çıktı

        try
        {
            if (adimAt(c, p, tetikAd)) kalan.push(adlar[i]);
        }
        catch (e)
        {
            try { p.getStates().setNumber("mh_geri", 0); } catch (e2) {}
        }
    }

    if (kalan.length > 0)
    {
        c.scheduleScript(ADIM_TICK, function (ctx)
        {
            dongu(ctx, kalan, tetikAd);
        });
    }
    else
    {
        try
        {
            var t = server.getPlayer(tetikAd);

        }
        catch (e3) {}
    }
}
```
