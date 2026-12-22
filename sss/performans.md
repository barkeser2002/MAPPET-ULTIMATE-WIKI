# SSS: Performans ve takılma

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](performans-2.md)

## Takılmanın nedeni benim scriptim mi?

Tahmin etme, dene:

1. Sunucuda `/forge tps` yaz. Ortalama tick süresi 50 milisaniyenin altındaysa sunucu yetişiyordur; sorun oyuncunun kendi bilgisayarında (parçacık, morph, görüntü mesafesi) olabilir.
2. Şüphelendiğin döngüyü durdur ve yeniden bak. Fark varsa nedeni bulmuşsundur.
3. Takılma düzenli aralıklarla geliyorsa (her 5 saniyede bir gibi) aynı aralıkla dönen bir döngü ara.

## Bir fonksiyonun ne kadar sürdüğünü nasıl ölçerim?

Başında ve sonunda saati al:

```javascript
function olc(p, ad, is)
{
    var bas = Date.now();

    is();

    var ms = Date.now() - bas;

    if (ms > 5) p.send("§e" + ad + ": " + ms + " ms");
}
```

Kullanımı: `olc(p, "tarama", function () { tara(c, p); });`. Bir tick 50 milisaniyedir ve sunucudaki her şey bu süreyi paylaşır; tek script 5 milisaniyeyi sık sık geçiyorsa ele alınmalıdır. `Date.now()` milisaniyeden küçük süreyi göstermez, 0 çıkması "bedava" demek değildir; işi 100 kez yapıp bölmek gerçek sayıyı verir.

## Hangi işler pahalı, hangileri ucuz?

| Ucuz | Orta | Pahalı |
| --- | --- | --- |
| Hesap, `if`, küçük dizi | `getEntities` ile tarama | Çok sayıda `setBlock`, büyük `fill` |
| State okuma, yazma | Uzun `rayTrace` | Büyük JSON'u her turda çözüp yazma |
| `getPlayer`, `getAllPlayers` | NPC çağırma | Yüzlerce ayrı `spawnParticles` çağrısı |
| Aksiyon çubuğu, tek ses | Menü kurma ve açma | Her tick menü ya da morph gönderme |

Asıl çarpan sıklıktır. Pahalı bir iş günde bir kez olabilir; ucuz bir iş her tick, her oyuncu için yapılınca pahalıya gelir.
