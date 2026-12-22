# İlk adım A11: Bekletme: sonra çalıştır

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bekletme.md)

## Sırayla adımlar

Zamanlamaları alt alta yazarsan hepsi **şimdiden** saymaya başlar. İkincisi birinciyi beklemez; süreyi sen büyütürsün:

```javascript
function soyle(c, ad, tick, yazi)
{
    c.scheduleScript(tick, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (o) o.send(yazi);
    });
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName());

    soyle(c, ad, 0,  "§eYaşlı Adam: §fDemek buraya kadar geldin.");
    soyle(c, ad, 40, "§eYaşlı Adam: §fÖnündeki kapıdan kimse dönmedi.");
    soyle(c, ad, 90, "§eYaşlı Adam: §fYine de girecek misin?");
}
```

`soyle` fonksiyonu tekrarı kaldırıyor. Bunu yapmayıp üç kez aynı bloğu yazsaydık değişiklik yapmak üç kat iş olurdu.

## Yapma

```javascript
// SUNUCUYU DONDURUR
var bitis = Date.now() + 3000;
while (Date.now() < bitis) { }
```

Bu üç saniye boyunca kimse hareket edemez ([hata avı H3](../hata-avi/bekleyen-while.md)).

## Kendini sına

1. Oyuncuyu 2 saniye sonra 10 blok yukarı taşı. Yere çakılınca hasar almasın istiyorsan `setFallDistance(0)` çağrısını ne zaman yapmalısın? Taşırken yaparsan düşüş ondan sonra sürer.
2. Diyaloğa dördüncü bir satır ekle ve onunla birlikte ses çal.
3. Diyalog satırlarını diziye koy: `[[0, "..."], [40, "..."]]` ve `for` ile zamanla. Fonksiyon kullanmadan, doğrudan döngünün içinde `scheduleScript` yazarsan neden hep son satır çıkar? Cevap: [hata avı H18](../hata-avi/dongude-son-deger.md).
