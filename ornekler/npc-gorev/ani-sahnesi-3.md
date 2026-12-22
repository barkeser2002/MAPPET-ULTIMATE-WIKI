# Örnek: Anı sahnesi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ani-sahnesi-2.md)

## Kod (devamı)

```javascript
// Ayrı fonksiyon şart: döngü içindeki function bütün satırlarda son sözü gösterirdi
function planla(c, tik, soz)
{
    c.scheduleScript(tik, function (c)
    {
        var yakin = c.getWorld().getEntities(BLOK.x, BLOK.y, BLOK.z, DUYMA);

        for (var i = 0; i < yakin.size(); i++)
        {
            if (yakin.get(i).isPlayer()) yakin.get(i).send("§b§o" + soz[1] + ": §7§o" + soz[2]);
        }
    });
}

function duman(dunya, n)
{
    dunya.spawnParticles(mappet.getParticleType("endRod"), true, n.x, n.y + 1, n.z, 25, 0.3, 0.8, 0.3, 0.02);
}
```

## Ayarlar

- `BLOK`: dokunulan blok.
- `HAYALETLER`: NPC kimliği, konum ve baktığı yön.
- `SOZLER`: bekleme tiki, konuşan ve söz.

## Nasıl çalışır, nelere dikkat

- `planla` ayrı fonksiyondur. Döngünün içinde yazılan `function`, döngü bittikten sonra çalıştığı için her satırda son sözü gösterirdi.
- `omur` hayaletleri 20 saniye sonra siler; sahne yarıda kalsa da haritada birikmezler.
- Görenin `ani.degirmen` state'i 1 olur, görev koşulu olarak kullanılabilir.

## Geliştirme fikirleri

- Yalnızca gece görünsün.
- Anıyı ilk kez görene hikâye ipucu ver.

## İlgili sayfalar

[gecikmeli çalıştırma](../../rehberler/zamanlama/gecikmeli-calistirma.md) · [NPC çağırma](../../rehberler/npc/npc-cagirma.md) · [parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
