# Çalışma O10: Korumalı bölge

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](korumali-bolge-2.md)

## Neden böyle

- Bakılan şey oyuncunun değil **bloğun** konumudur. Oyuncu bölgenin dışında durup içerideki bloğu kırabilir.
- `icinde` üç ekseni döngüyle denetler. `Math.min` ve `Math.max` sayesinde "Pazar" satırındaki ters sıralı köşeler de çalışır.
- `Number(...)`: değerler Java sayısı olarak gelir; bir kez JavaScript sayısına çevirmek sonraki hesapları güvene alır.
- `String(p.getName())`: Java yazısını JavaScript yazısına çevirir; `indexOf` dizi içinde kesin eşitlik arar.
- Eleme sırası: önce bölge, sonra izin. Oyuncuların kırdığı blokların çoğu hiçbir bölgede değildir, o yolda izin listesine hiç bakılmaz.

## Kendini sına

1. Bölgeye sandık koruması ekle: `block_interact` olayında blok `minecraft:chest` ise iptal et.
2. Patlamalar bu tetikleyicilerden geçmez. Bölgede TNT koymayı yasaklamak yeter mi? Dışarıdan yuvarlanan patlamayı düşün.
3. Bölgeleri koddan çıkarıp sunucu state'inde JSON olarak tut ve `/mp script exec @s bolge koseBir` gibi iki komutla yeni bölge ekle. Kalıp: [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md).
