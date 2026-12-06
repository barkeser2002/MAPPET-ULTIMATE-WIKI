# Rehber: Kır ve onar: geçici yıkım

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](kir-ve-onar.md) · [sonraki](kir-ve-onar-3.md)

```javascript
function onarAdimi(c)
{
    var world = c.getWorld();
    var bloklar = c.getValue("bloklar"), idListe = c.getValue("idListe");
    var y = c.getValue("onarY"), maxY = c.getValue("onarMaxY");

    if (bloklar === null || idListe === null || y > maxY) return;

    for (var i = 0; i < bloklar.length; i += 5)
    {
        if (bloklar[i + 1] !== y) continue;

        world.setBlock(mappet.createBlockState(idListe[bloklar[i + 3]], bloklar[i + 4]),
            bloklar[i], y, bloklar[i + 2]);
    }

    c.setValue("onarY", y + 1);
    c.scheduleScript("onarAdimi", 2);
}
```

Başlatma: `kraterAc(...)` çağrısından sonra `c.scheduleScript("onarAdimi", 200)` ile onarımı 10 saniye sonraya kur. `setValue` çağrıları `scheduleScript`'ten önce gelmeli, çünkü değerler zamanlama anında kopyalanır, bkz. [gecikmeli çalıştırma](../zamanlama/gecikmeli-calistirma.md).

Aşağıdan yukarı onarmanın nedeni: kum ve çakıl gibi düşen bloklar altı boşken konursa düşer. Alt katman önce gelince yerlerinde kalırlar.

Kraterin doğal görünmesi için `nukleerpat.js` derinliği rastgele kısaltır: kenar sütunlarında yüzde 40 olasılıkla 2, yüzde 40 olasılıkla 1 blok daha sığ kazar.

Bu yöntemin sınırları:

- Kayıt yalnızca bellektedir. Onarım beklenirken sunucu kapanırsa çukur kalıcı olur. Kalıcılık gereken yerde listeyi state'e yaz, bkz. [geçici blok izi](blok-izi.md).
- Sandık gibi blokların içeriği kaydedilmez; geri gelen sandık boştur. Bu tür blokları kırılmaz listesine al.
- Onarım sırasında bloğun olduğu yerde duran oyuncu içine gömülür. Onarım adımında o katmandaki oyuncuları bir blok yukarı taşı ya da onarımı oyunculara haber ver.
