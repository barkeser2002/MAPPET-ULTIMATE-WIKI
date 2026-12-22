# NPCPolat.js — morphSkiniUygula() (satır 2520)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun o an üzerindeki morph'un TAMAMINI (model + skin) bota kopyalar.
// Morph yoksa hesap skinine düşer. Hem "Kendi Morphumu Kopyala" butonu hem
// "morphuygula!" chat komutu bunu kullanır.
// uiContext verilirse (buton üzerinden çağrıldıysa) durum satırını da günceller.
function morphSkiniUygula(c, uiContext)
{
    var player = c.getSubject();
    var snbt = oyuncuMorphSnbt(player);

    if (snbt !== null)
    {
        var sonuc = morphiKaydetVeUygula(c, snbt);

        if (uiContext)
        {
            durumYaz(uiContext, sonuc.basarili ? "§a● Morphun kopyalandı!" : "§c● Morph uygulanamadı!", sonuc.basarili ? 0x55ff55 : 0xff5555);
        }

        if (sonuc.basarili) player.send("§aMorphun bota kopyalandı! Artık §fbotspawn! §ayazabilirsin.");

        return;
    }

    // Üzerinde morph yok -> hesap skinine düş
    var yol = "https://minotar.net/skin/" + String(player.getName());
    var s2 = skiniKaydetVeUygula(c, yol, "hesap");

    if (uiContext)
    {
        durumYaz(uiContext, s2.basarili ? "§e● Morph bulunamadı, hesap skinin kullanıldı." : "§c● Skin uygulanamadı!", s2.basarili ? 0xffff55 : 0xff5555);
    }
}
```
