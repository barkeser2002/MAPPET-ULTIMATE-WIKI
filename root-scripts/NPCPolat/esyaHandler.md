# NPCPolat.js — esyaHandler() (satır 2433)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](esyaHandler-2.md)

```javascript
function esyaHandler(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();
    var states = player.getStates();

    if (last === "geri")
    {
        duzenleEkraniAc(c);

        return;
    }

    if (last === "temizle")
    {
        for (var t = 0; t < SLOTLAR.length; t++)
        {
            states.setString(SLOTLAR[t].key, "");
        }

        tumBotlarinKitiniTemizle(c);
        durumYaz(uiContext, "§e● Eşya ve zırhlar temizlendi.", 0xffff55);
        player.send("§eBot eşyası ve zırhları temizlendi.");

        return;
    }

    if (last !== "aktar") return;

    // Bu ekranda değiştirilen (dolu seçilmiş) slotları kaydet; dokunulmayanlar eskisi gibi kalır
    var kaydedilen = [];

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        var s = SLOTLAR[i];

        if (!data.has(s.id)) continue;

        var item = null;

        try { item = mappet.createItem(data.getCompound(s.id)); } catch (err) { item = null; }

        if (item === null || item === undefined || item.isEmpty()) continue;

        // Bot her parçadan tek bir tane taşısın (64'lük yığın olsa bile)
        try { item.setCount(1); } catch (err) {}

        states.setString(s.key, String(item.serialize().stringify()));
        kaydedilen.push(s.ad);
    }
```
