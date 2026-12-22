# NPCPolat.js — morphHandler() (satır 2696)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](morphHandler-2.md)

```javascript
function morphHandler(c)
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

    if (last === "sifirla")
    {
        states.setString(KEY_MORPH, "");
        durumYaz(uiContext, "§e● Morph sıfırlandı. Yeni botlar normal doğar.", 0xffff55);
        player.send("§eKayıtlı morph silindi. (Yaşayan botların görünümü değişmez; yeni botlar normal NPC olur.)");

        return;
    }

    if (last !== "kaydet") return;

    var snbt = "";
    var yazilan = "";

    try { yazilan = String(data.getString("morphad")).trim(); } catch (err) { yazilan = ""; }

    if (yazilan.length > 0)
    {
        // Elle yazılan morph adı: "{...}" ise olduğu gibi, değilse {Name:"ad"}
        snbt = (yazilan.charAt(0) === "{") ? yazilan : "{Name:\"" + yazilan.replace(/"/g, "") + "\"}";
    }
    else
    try
    {
        if (data.has("morph"))
        {
            var comp = data.getCompound("morph");

            try { snbt = String(comp.stringify()); } catch (e1) { snbt = String(comp); }
        }
    }
    catch (err) { snbt = ""; }

    if (snbt === "" || snbt === "null" || snbt === "undefined" || snbt === "{}")
    {
        durumYaz(uiContext, "§c● Önce kutuya tıklayıp bir morph seç!", 0xff5555);

        return;
    }

    var sonuc = morphiKaydetVeUygula(c, snbt);
```
