# IMappetQuests

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Oyuncunun görev listesi: görev verme, bitirme, bırakma ve denetleme.

- Nasıl alınır: `oyuncu.getQuests()` (yalnızca oyuncularda)
- Özgün İngilizce Javadoc: [ai/api/IMappetQuests.txt](../../ai/api/IMappetQuests.txt)

## Görevler

- [`has`](has.md): Oyuncunun listesinde bu görev var mı, söyler
- [`add`](add.md): Görevi oyuncuya verir
- [`isComplete`](isComplete.md): Görevin şartları tamamlandı mı, söyler
- [`complete`](complete.md): Görevi bitirir, ödülünü verir ve listeden çıkarır
- [`decline`](decline.md): Görevi ödül vermeden listeden siler
- [`getIds`](getIds.md): Oyuncudaki görevlerin kimliklerini Java `Set` olarak döndürür
