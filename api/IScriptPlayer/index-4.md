# IScriptPlayer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](index-3.md) · [sonraki](index-5.md)

## XP, açlık ve doğma noktası

- [`getXpLevel`](getXpLevel.md): Deneyim seviyesini döndürür
- [`getXpPoints`](getXpPoints.md): Şimdiki seviyenin içindeki deneyim puanını döndürür (toplam puan değil)
- [`addXp`](addXp.md): Deneyim puanı ekler; yeterliyse seviye atlatır
- [`setXp`](setXp.md): Seviyeyi ve o seviyedeki puanı ayarlar
- [`getHunger`](getHunger.md): Açlık değerini döndürür: 20 tok, 0 aç
- [`setHunger`](setHunger.md): Açlık değerini ayarlar (0-20)
- [`getSaturation`](getSaturation.md): Doygunluğu döndürür
- [`setSaturation`](setSaturation.md): Doygunluğu ayarlar
- [`getSpawnPoint`](getSpawnPoint.md): Oyuncunun yeniden doğma noktasını döndürür; kendine ait noktası yoksa dünyanın doğma noktası gelir
- [`setSpawnPoint`](setSpawnPoint.md): Oyuncunun yeniden doğma noktasını ayarlar

## Ses

- [`playSound`](playSound.md): Oyun sesini yalnızca bu oyuncuya, verilen noktadan çalar
- [`playStaticSound`](playStaticSound.md): Oyun sesini konumsuz çalar: oyuncu ışınlansa bile kesilmez ve kısılmaz
- [`stopSound`](stopSound.md): Bu oyuncuda çalan belirli bir oyun sesini keser
- [`stopAllSounds`](stopAllSounds.md): Bu oyuncuda çalan bütün oyun seslerini keser
