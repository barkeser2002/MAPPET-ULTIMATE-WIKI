# DwayneItem.js — morphBul() (satır 116)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// NPC'ye verilecek morph: oyuncu çevrimiçiyse şu anki morph'u, değilse seçim anındaki,
// o da yoksa yedek model + skin
function morphBul(c, ad, kayitli)
{
    try
    {
        var o = c.getServer().getPlayer(ad);

        if (o)
        {
            var m = o.getMorph();

            if (m) return mappet.createMorph(mappet.toNBT(m));
        }
    }
    catch (err) {}

    if (kayitli !== "")
    {
        try
        {
            return mappet.createMorph(kayitli);
        }
        catch (err)
        {
            mappet.getLogger().error("envanter_npc kayitli morph gecersiz: " + err);
        }
    }

    var skin = String(YEDEK_SKIN).replace("{ad}", gecerliIsim(ad) ? ad : "Steve");

    return mappet.createMorph('{Name:"' + YEDEK_MODEL + '",Skin:"' + skin + '"}');
}
```
