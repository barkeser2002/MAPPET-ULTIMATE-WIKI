# NPCPolat.js — tamYetkiHandler() (satır 1793)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function tamYetkiHandler(c)
{
    var player = c.getSubject();

    // Tam yetkiyi SADECE sahip verebilir / alabilir
    if (!sahipMi(player) || !sifreOnayli(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();

    if (last === "geri")
    {
        main(c);

        return;
    }

    if (last !== "ekle" && last !== "cikar") return;

    var isim = String(data.getString("isim")).trim().toLowerCase();

    if (isim.length === 0)
    {
        player.send("§cBir isim yaz!");

        return;
    }

    if (isim === SAHIP)
    {
        player.send("§eSahip zaten her zaman tam yetkili.");

        return;
    }

    var l = tamYetkiListe(c);
    var idx = l.indexOf(isim);

    if (last === "ekle")
    {
        if (idx >= 0)
        {
            player.send("§e" + isim + " zaten tam yetkili.");
        }
        else
        {
            l.push(isim);
            tamYetkiKaydet(c, l);
            player.send("§a" + isim + " artık TAM YETKİLİ: scripti kullanır, NPC Yönetim Ekleme butonunu görür.");
        }
    }
    else
    {
        if (idx < 0)
        {
            player.send("§e" + isim + " tam yetkili listesinde yok.");
        }
        else
        {
            l.splice(idx, 1);
            tamYetkiKaydet(c, l);
            player.send("§e" + isim + " kişisinin tam yetkisi alındı.");
        }
    }

    uiContext.get("liste").label(tamYetkiMetni(c));
    uiContext.get("isim").label("");
}
```
