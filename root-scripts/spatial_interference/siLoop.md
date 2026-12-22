# spatial_interference.js — siLoop() (satır 800)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function siLoop(c)
{
    if (Number(c.getValue("siid")) !== Number(mappet.get(LOOP_KEY))) return;

    var next = ADIM_TICK;
    var devam = true;

    try
    {
        var now = simdi();

        mappet.set(HB_KEY, String(now));

        var veri = veriOku(c);
        var zonlar = [];
        var i;

        for (i = 0; i < veri.zonlar.length; i++)
        {
            if (veri.zonlar[i].aktif) zonlar.push(veri.zonlar[i]);
        }

        var players = tumOyuncular(c);
        var biriIcerde = false;
        var regionVar = false;

        for (i = 0; i < players.length; i++)
        {
            try
            {
                if (String(mappet.get("si_reg_" + String(players[i].getName()))) === "1") regionVar = true;

                if (oyuncuIsle(c, players[i], zonlar, now, veri.ayar)) biriIcerde = true;
            }
            catch (perr)
            {
                logla("oyuncuIsle hata: " + perr);
            }
        }

        // Yapacak iş kalmadıysa döngüyü uyut (yeni bölge / giriş gelince yeniden başlar)
        devam = (zonlar.length > 0 || regionVar || biriIcerde);
    }
    catch (err)
    {
        logla("siLoop hata: " + err);
        next = 20;
    }

    if (!devam)
    {
        mappet.set(HB_KEY, "0");

        return;
    }

    try { c.scheduleScript("siLoop", next); }
    catch (e2) {}
}
```
