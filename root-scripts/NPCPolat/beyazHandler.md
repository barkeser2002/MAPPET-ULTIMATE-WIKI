# NPCPolat.js — beyazHandler() (satır 3033)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function beyazHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var player = c.getSubject();
    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();

    if (last === "geri")
    {
        komutEkraniAc(c);

        return;
    }

    if (last !== "ekle" && last !== "cikar") return;

    var isim = String(data.getString("isim")).trim().toLowerCase();

    if (isim.length === 0)
    {
        player.send("§cBir isim yaz!");

        return;
    }

    var l = beyazListe(player);
    var idx = l.indexOf(isim);

    if (last === "ekle")
    {
        if (idx >= 0)
        {
            player.send("§e" + isim + " zaten listede.");
        }
        else
        {
            l.push(isim);
            beyazKaydet(player, l);
            player.send("§a" + isim + " artık saldırı listesinden muaf. Sana vursa da saldırılmayacak.");
        }
    }
    else
    {
        if (idx < 0)
        {
            player.send("§e" + isim + " listede yok.");
        }
        else
        {
            l.splice(idx, 1);
            beyazKaydet(player, l);
            player.send("§e" + isim + " listeden çıkarıldı.");
        }
    }

    uiContext.get("liste").label(listeMetni(player));
    uiContext.get("isim").label("");
}
```
