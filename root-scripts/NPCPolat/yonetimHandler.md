# NPCPolat.js — yonetimHandler() (satır 1868)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yonetimHandler(c)
{
    var player = c.getSubject();

    // Sadece sahip ve tam yetkililer normal yetki verebilir / alabilir
    if (!yonetimYetkisi(c, player))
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
        player.send("§eSahip zaten her zaman yetkili.");

        return;
    }

    var l = yetkiListe(c);
    var idx = l.indexOf(isim);

    if (last === "ekle")
    {
        if (idx >= 0)
        {
            player.send("§e" + isim + " zaten yetkili.");
        }
        else
        {
            l.push(isim);
            yetkiKaydet(c, l);
            player.send("§a" + isim + " artık scripti kullanabilir.");
        }
    }
    else
    {
        if (idx < 0)
        {
            player.send("§e" + isim + " yetkili listesinde yok.");
        }
        else
        {
            l.splice(idx, 1);
            yetkiKaydet(c, l);
            player.send("§e" + isim + " kişisinin yetkisi alındı.");
        }
    }

    uiContext.get("liste").label(yetkiMetni(c));
    uiContext.get("isim").label("");
}
```
