# NPCPolat.js — morphiKaydetVeUygula() (satır 2592)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Morph'u kaydeder (yeni botlar için) + yaşayan tüm botlara uygular
function morphiKaydetVeUygula(c, snbt)
{
    var player = c.getSubject();
    var states = player.getStates();

    states.setString(KEY_MORPH, snbt);
    states.setString(KEY_SKIN, ""); // eski skin yeni morph'un üstüne binmesin

    var bots = getBots(c);
    var basarili = 0;

    for (var i = 0; i < bots.length; i++)
    {
        if (botaMorphVer(bots[i], snbt)) basarili++;
    }

    if (bots.length > 0 && basarili === 0)
    {
        player.send("§cMorph uygulanamadı. Hata: §7" + MORPH_HATA);

        return { basarili: false };
    }

    // Yeni botlar için morph geçerli mi, bir kez dene
    try
    {
        if (mappet.createMorph(snbt) === null) return { basarili: false };
    }
    catch (err)
    {
        player.send("§cMorph geçersiz. Hata: §7" + String(err));

        return { basarili: false };
    }

    return { basarili: true };
}
```
