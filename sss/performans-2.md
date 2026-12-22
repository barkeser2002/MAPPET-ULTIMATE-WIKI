# SSS: Performans ve takılma

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](performans.md) · [sonraki](performans-3.md)

## Döngüm ne sıklıkta dönmeli?

Gereken en seyrek aralıkta:

| İş | Aralık |
| --- | --- |
| Akıcı hareket, kare kare animasyon | 1 ya da 2 tick |
| Bölgede mi, yakında mı denetimi | 5 ile 10 tick |
| Aksiyon çubuğu sayacı | 10 ya da 20 tick |
| İksir tazeleme | 40 tick ve üstü |
| Kayıt, sıralama güncelleme | Yalnızca değişince |

Her tick dönen bir döngüyü 5 tick'e çıkarmak yükü beşte bire indirir ve çoğu işte fark edilmez.

## Her oyuncuya ayrı döngü mü, tek döngü mü?

Bir güç açıkken yalnızca o oyuncu için dönen döngü sorun değildir. Bütün oyuncularda sürekli dönen işler ise tek döngüde toplanmalı: listeyi bir kez alır, herkesi gezer, iş kalmayınca kendini kapatır ([çalışma İ4](../calismalar/ileri/tek-dongu.md)).

`server_tick` tetikleyicisine bağlı script saniyede 20 kez, kimse yokken bile çalışır. Kullanman gerekiyorsa ilk satırda ele:

```javascript
function main(c)
{
    var dunya = c.getServer().getWorld(0);                    // burada c.getWorld() boştur

    if (dunya.getTotalTime() % 20 !== 0) return;              // saniyede bir

    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++) kontrol(c, liste.get(i));
}

function kontrol(c, p)
{
    if (p.getPosition().y < 0) p.setPosition(0, 80, 0);
}
```

## Varlık taramasını nasıl hafifletirim?

- Yarıçapı küçült. 10 yerine 20 yazmak taranan hacmi sekiz katına çıkarır.
- Oyuncu arıyorsan tarama yapma; `getAllPlayers()` listesinde uzaklığa bak ([hata avı H23](../calismalar/hata-avi/buyuk-yaricap.md)).
- Ucuz elemeyi başa koy: önce `isPlayer()`, sonra uzaklık, en son ışın ya da kayıt okuma.
- Uzaklıkta karekök alma, kareleri karşılaştır: `dx * dx + dy * dy + dz * dz < r * r`.
