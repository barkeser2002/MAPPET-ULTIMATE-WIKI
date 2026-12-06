# SSS: Efekt ve komut sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](efekt-ve-komut-sorunlari-2.md)

## Parçacık görünmüyor

- Ad yanlış. `mappet.getParticleType` yanlış adda `null` verir ve sonraki çağrı hata çıkarır. Adlar büyük ve küçük harfe duyarlıdır: `magicCrit`, `endRod` ([efekt adları](../kopya-kagidi/efekt-adlari.md)).
- Uzakta. `spawnParticles` ikinci argümanı `false` ise parçacık yalnızca 32 blok içindeki oyunculara gider; `true` uzaktan da gösterir ve oyuncunun "en az parçacık" ayarını aşar.
- Adet ya da konum hatalı: adet 0, ya da parçacık oyuncunun ayağında (göz hizası için `pos.y + 1.5`).

## Ses çalmıyor

- Ad yeni sürümden alınmış. 1.12.2'de `entity.endermen.teleport`, `block.note.pling` gibi eski adlar geçerlidir ([efekt adları](../kopya-kagidi/efekt-adlari.md)). Yanlış ad hata vermez.
- Uzakta çalınıyor. Ses şiddeti 1 iken yaklaşık 16 blok duyulur; daha uzağa duyurmak için şiddeti büyüt.
- `p.playSound` yalnızca o oyuncuya çalar; herkes duysun istiyorsan dünyada çal ([ses çalma](../rehberler/efektler/ses-calma.md)).

## İksir etkisi verilmiyor

- Ad yanlış: `strenght` değil `strength`. `mappet.getPotion` yanlış adda `null` verir.
- Süre birimi karıştı: komutta saniye, `applyPotion` çağrısında tick. 10 yazınca API'de yarım saniye olur.
- Seviye sıfırdan başlar: 0 birinci seviyedir.

## Başlık görünmüyor ya da hemen kayboluyor

Süreler bir önceki başlıktan kalmıştır. Başlıktan önce `p.sendTitleDurations(10, 60, 10)` çağır (tick). Alt başlık tek başına görünmez; ana başlık boş bile olsa gönderilmelidir.
