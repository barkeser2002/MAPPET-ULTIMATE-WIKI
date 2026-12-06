# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_analiz-2.md) · [sonraki](_analiz-4.md)

HUD'da ve panelde tuş harfi görünsün istenirse `YET` tablosundaki `harf` alanına bağlanan tuş yazılır. Boş bırakılırsa yalnızca yetenek adı görünür.

## Ayarlar
Hepsi üst seviyedeki `CFG` nesnesindedir ([üst seviye](_ust-seviye.md)).

- `herkesKullansin`, `yetkililer`: kimin kullanabileceği.
- `techMax`, `magicMax`, `techYenile`, `magicYenile`, `yenileBekleme`: havuz boyutu, saniyedeki yenilenme ve harcamadan sonra yenilenmenin başlaması için geçen tick.
- `hudSahne`, `hudIndex`, `hudGenislik`, `hudAralik`, `hudZemin`: HUD sahnesi ve görünümü. `hudSahne` boşsa HUD sahnesi kullanılmaz.
- `partikul`, `ses`, `oyuncuyaHasar`, `seriVurus`, `menzil`: genel davranış.
- `tusBypass`: mod açıkken tetikleyici tuşlarının Minecraft işlevini kapatır (yeni Mappet ister, aşağıya bak).
- `ucusHiz`, `ucusBedel`: üç hız kademesi ve saniyelik Tech bedeli.
- `isinBlokKir`, `isinOnarSn`, `isinKirma`: Death Ray'in blok kırması, kırılan blokların geri gelme süresi ve kırılmayan bloklar.
- `botSablon`, `botSayi`, `botSure`, `botCan`, `botHasar`: Doombot.
- Öteki yeteneklerin hasar, menzil ve süre değerleri kendi başlıkları altındadır.

## Nasıl çalışır
1. [baslat()](baslat.md) `doom_acik` durumunu 1 yapar, rastgele bir jeton üretip hem oyuncunun `RT` kaydına hem `doom_jeton` durumuna yazar ve döngüyü kurar.
2. [cekirdek()](cekirdek.md) `c.scheduleScript(1, ...)` ile kendini her tick yeniden planlar. On tick'te bir oyuncuyu adıyla yeniden bulur; oyuncu çıkmışsa, mod kapanmışsa ya da `doom_jeton` başka bir döngüye geçmişse çekilir.
3. [adim()](adim.md) her tick enerjiyi yeniler, her yeteneğin `...Adim` fonksiyonunu [calis()](calis.md) içinden çağırır ve HUD'u günceller. Bir yeteneğin hatası ötekileri durdurmaz.
