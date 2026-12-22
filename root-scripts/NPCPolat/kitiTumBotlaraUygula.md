# NPCPolat.js — kitiTumBotlaraUygula() (satır 2162)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Şu an yaşayan tüm botlara kayıtlı kiti verir. İşlem gören bot sayısını döndürür.
function kitiTumBotlaraUygula(c, kit)
{
    var bots = getBots(c);
    var sayi = 0;

    for (var i = 0; i < bots.length; i++)
    {
        if (botaKitVer(bots[i], kit) > 0) sayi++;
    }

    return sayi;
}
```
