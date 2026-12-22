# NPCPolat.js — chat() (satır 1457)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](chat.md) · [sonraki](chat-3.md)

```javascript
    // Yetkili ama şifreyi girmemişse komut çalışmaz (mesaj sohbette de görünmesin)
    if (!sifreOnayli(c, player))
    {
        try { c.cancel(); } catch (err) {}

        player.send("§c[HATA] Önce şifreyi girmen gerekiyor. §7Scripti menüden aç ve şifreyi yaz.");

        return;
    }

    // Komut mesajı sohbette görünmesin (asker! hariç: onun mesajı görünür kalır)
    if (komut !== "asker")
    {
        try { c.cancel(); } catch (err) {}
    }

    if (komut === "botspawn")
    {
        // Ana menü değil, doğrudan "Bot Oluştur" ekranı
        olusturEkraniAc(c);
    }
    else if (komut === "takip" || komut === "takib")
    {
        komutCalistir(c, "takip", "");
    }
    else if (komut === "dur")
    {
        komutCalistir(c, "dur", "");
    }
    else if (komut === "koruma")
    {
        // Açıksa kapat, kapalıysa aç
        if (String(player.getStates().getString(KEY_MODE)) === "koruma")
        {
            komutCalistir(c, "koruma_kapat", "");
        }
        else
        {
            komutCalistir(c, "koruma", "");
        }
    }
    else if (komut === "saldir" || komut === "saldır")
    {
        komutCalistir(c, "saldir", arg);
    }
    else if (komut === "imha")
    {
        botlariImhaEt(c);
    }
    else if (komut === "asker")
    {
        komutCalistir(c, "asker", "");
    }
    else if (komut === "rahat")
    {
        komutCalistir(c, "rahat", "");
    }
    else if (komut === "morphuygula")
    {
        if (!yetkiVar(c, player))
        {
            player.send(HATA_YETKI);
        }
        else
        {
            morphSkiniUygula(c, null);
        }
    }
    else
    {
```
