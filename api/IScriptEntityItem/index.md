# IScriptEntityItem

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Yerde duran eşya varlığı: alınma gecikmesi, ömrü ve kime ait olduğu ayarlanır.

- Nasıl alınır: `world.dropItemStack(...)`, `varlik.dropItem(...)` ya da `isItem()` denetiminden sonra varlığın kendisi
- Üst sınıf: [IScriptEntity](../IScriptEntity/index.md); oradaki yöntemler burada da çağrılır
- Özgün İngilizce Javadoc: [ai/api/IScriptEntityItem.txt](../../ai/api/IScriptEntityItem.txt)

## Eşya

- [`getItem`](getItem.md): Yerdeki eşya yığınını döndürür
- [`setItem`](setItem.md): Yerdeki eşyayı başka bir yığınla değiştirir

## Alınma ve ömür

- [`getPickupDelay`](getPickupDelay.md): Eşyanın alınabilmesine kalan tick sayısını döndürür
- [`setPickupDelay`](setPickupDelay.md): Alınma gecikmesini tick olarak ayarlar
- [`setDefaultPickupDelay`](setDefaultPickupDelay.md): Alınma gecikmesini olağan değerine (10 tick) döndürür
- [`setInfinitePickupDelay`](setInfinitePickupDelay.md): Eşyayı hiç alınamaz yapar
- [`canPickup`](canPickup.md): Eşya şu anda alınabilir mi, söyler
- [`getAge`](getAge.md): Eşyanın yaşını tick olarak döndürür
- [`setAge`](setAge.md): Eşyanın yaşını ayarlar. 0 vermek kaybolma süresini baştan başlatır
- [`getLifespan`](getLifespan.md): Eşyanın ömrünü tick olarak döndürür; olağan değer 6000'dir (5 dakika)
- [`setLifespan`](setLifespan.md): Eşyanın ömrünü tick olarak ayarlar
- [`setNoDespawn`](setNoDespawn.md): Eşyanın yaşını -6000 yapar: olağan ömürle yaklaşık 10 dakika durur, sonra yine kaybolur
