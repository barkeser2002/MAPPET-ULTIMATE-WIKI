# NPCPolat.js — morphHandler() (satır 2696)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](morphHandler.md)

```javascript
    if (sonuc.basarili)
    {
        durumYaz(uiContext, "§a● Morph kaydedildi!", 0x55ff55);
        player.send("§a● Morph kaydedildi! Artık §fbotspawn! §ayazabilirsin. Yaşayan botlar da hemen bu morph oldu.");
    }
    else
    {
        durumYaz(uiContext, "§c● Morph uygulanamadı!", 0xff5555);
    }
}
```
