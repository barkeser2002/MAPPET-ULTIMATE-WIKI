# Rehber: Patlama, yıldırım ve hava

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](patlama-ve-yildirim-2.md)

Patlamanın üç biçimi var:

```javascript
world.explode(x, y, z, 4);                           // blok kırar, ateş çıkarmaz
world.explode(x, y, z, 4, false, false);             // ateş yok, blok kırmaz
world.explode(p, x, y, z, 4, false, true);           // p hasar almaz
```

Değerler: (patlatan varlık), x, y, z, güç, ateş çıkarsın mı, blokları kırsın mı. Güç 4 TNT'ye eşittir.

Beş değerli çağrı (`explode(x, y, z, 4, true)`) yoktur ve hata verir; `patla.js` bu yüzden çalışmaz. Ateş ya da blok seçeneği vereceksen ikisini birlikte yaz.

Blok kırmayan patlama (`false, false`) canlılara yine hasar verir ve onları savurur. Harita bozmadan vuruş hissi vermenin en kolay yolu budur. Hasarı kendin hesaplayacaksan patlamayı hiç kullanma; parçacık, ses ve doğrudan hasar ver:

```javascript
function sahtePatlama(c, x, y, z, yaricap, hasar, yapan)
{
    var world = c.getWorld();
    var tur = mappet.getParticleType("hugeexplosion");

    if (tur !== null) world.spawnParticles(tur, true, x, y, z, 1, 0, 0, 0, 0);

    world.playSound("minecraft:entity.generic.explode", x, y, z, 4.0, 0.8);

    var liste = world.getEntities(x, y, z, yaricap);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i];

        if (!e.isLivingBase() || e.isSame(yapan)) continue;

        e.damageAs(yapan, hasar);
    }
}
```

Hasar çeşitleri için bkz. [hasar rehberleri](../hasar/index.md). Blokları kırıp sonra geri getirmek için bkz. [kır ve onar](../bloklar/kir-ve-onar.md).

Yıldırım bir varlıktır, üretilince çakar. `animasyonamasyali.js` önce komutu dener, komut başarısız olursa (sonuç 0) varlığı doğrudan üretir:
