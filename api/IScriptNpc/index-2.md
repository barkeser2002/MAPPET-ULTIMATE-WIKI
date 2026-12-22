# IScriptNpc

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](index.md) · [sonraki](index-3.md)

## Davranış

- [`follow`](follow.md): NPC'nin izleyeceği hedefi değiştirir: oyuncu adı ya da `"@r"`; boş metin izlemeyi bıraktırır
- [`setWander`](setWander.md): Boştayken rastgele gezinmeyi açar ya da kapatır
- [`doesWander`](doesWander.md): NPC boştayken geziniyor mu, söyler
- [`setLookAround`](setLookAround.md): Boştayken etrafa bakınmayı açar ya da kapatır
- [`doesLookAround`](doesLookAround.md): NPC boştayken etrafa bakınıyor mu, söyler
- [`setLookAtPlayer`](setLookAtPlayer.md): Yakındaki oyuncuya bakmayı açar ya da kapatır
- [`doesLookAtPlayer`](doesLookAtPlayer.md): NPC yakındaki oyuncuya bakıyor mu, söyler
- [`setImmovable`](setImmovable.md): NPC'nin itilmesini engeller ya da serbest bırakır
- [`isImmovable`](isImmovable.md): NPC itilemez mi, söyler
- [`setCanSwim`](setCanSwim.md): Yüzme yeteneğini açar ya da kapatır
- [`canSwim`](canSwim.md): NPC yüzebiliyor mu, söyler
- [`canPickUpLoot`](canPickUpLoot.md): Bu sürümde etkisizdir: NPC yalnızca paneldeki eşya toplama seçeneğine bakar
- [`setNpcSpeed`](setNpcSpeed.md): Yürüme hızını değiştirir
- [`getNpcSpeed`](getNpcSpeed.md): Yürüme hızını döndürür
- [`setPathDistance`](setPathDistance.md): Yol bulma mesafesini değiştirir; "oyuncuya bak" seçeneğinin görüş mesafesini de belirler
- [`getPathDistance`](getPathDistance.md): Yol bulma mesafesini döndürür
