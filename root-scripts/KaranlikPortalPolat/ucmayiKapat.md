# KaranlikPortalPolat.js — ucmayiKapat() (satır 504)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  SÜZÜLEREK İNİŞ
//  Varış portalını açar, oyuncuyu portalın içine alır ve yavaşça aşağı süzdürür.
//  (1.12.2'de levitation seviye 254 = negatif seviye = yavaş aşağı süzülme)
// ---------------------------------------------------
// Oyuncunun uçmasını kapatır (yaratıcı moddakilerin uçması bozulmaz)
function ucmayiKapat(c, q, ad)
{
    if (!UCMA_KAPAT) return;

    try
    {
        var cap = q.getMinecraftEntity().field_71075_bZ;   // PlayerCapabilities

        if (cap.field_75098_d)         // yaratıcı moddaysa
        {
            if (UCMA_OYUN_MODU !== "")
            {
                c.executeCommand("gamemode " + UCMA_OYUN_MODU + " " + ad);
                q.send("§e[Portal] §fUçma kapatıldı (oyun modun " + UCMA_OYUN_MODU + " yapıldı).");
            }
            else
            {
                cap.field_75100_b = false; // en azından havada uçuşu kes
                q.getMinecraftEntity().func_71016_p();
            }
        }
        else
        {
            cap.field_75100_b = false; // isFlying
            cap.field_75101_c = false; // allowFlying
            q.getMinecraftEntity().func_71016_p();   // oyuncuya güncel yetenekleri gönder
        }
    }
    catch (err)
    {
        mappet.getLogger().error("ucma kapatilamadi: " + err);
    }

    // Havadayken uçma kapanınca düşme hasarı almasın
    c.executeCommand("effect " + ad + " minecraft:resistance " + UCMA_KORUMA + " 4 true");
}
```
