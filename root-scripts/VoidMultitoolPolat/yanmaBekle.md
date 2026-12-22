# VoidMultitoolPolat.js — yanmaBekle() (satır 204)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yanma beklemesi: oyuncu yanarsa eski morph'una doner
function yanmaBekle(c, ad, kimlik)
{
    var player = c.getServer().getPlayer(ad);

    if (!player) return;

    var st = player.getStates();

    if (st.getNumber(K_YANMA) !== 1 || st.getNumber(K_YLOOP) !== kimlik) return;

    try
    {
        if (player.isBurning())
        {
            eskiMorphaDon(player);
            st.setNumber(K_YANMA, 0);

            // Eski morph'a donunce ucma kapanir (eski modu yaratici ise kalir)
            try
            {
                var egm = st.getNumber(K_ESKI_GM);

                if (egm !== 1 && egm !== 3) player.setFlyingEnabled(false);
            }
            catch (e8) { hataYaz("ucma kapat", e8); }

            // Yanarsa tum efektler temizlenir (paralysis dahil)
            try { c.executeCommand("/effect " + player.getName() + " clear"); }
            catch (e9) { hataYaz("effect clear", e9); }

            return;
        }
    }
    catch (err)
    {
        hataYaz("yanmaBekle", err);
    }

    c.scheduleScript(YANMA_TICK, function (c2)
    {
        yanmaBekle(c2, ad, kimlik);
    });
}
```
