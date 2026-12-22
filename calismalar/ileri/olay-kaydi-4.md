# Çalışma İ8: Olay kaydı ve sayfalı liste

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](olay-kaydi-3.md)

## Neden böyle

- Kayıt eskiden yeniye duruyor, gösterirken `reverse` ile dönüyor. Eklemek dizinin sonunda ucuzdur, kırpmak baştan `slice` ile tek satırdır.
- `ac` sayfa numarasını kendisi sınırlıyor. Butonlar eksi bir ya da olmayan bir sayfa istese de menü bozulmaz.
- Metin 80 karaktere kırpılıyor. 200 satır, satır başına 80 karakter: anahtar en çok 25 KB civarında kalır. Sınır koymadığın her liste bir gün sorun olur.
- `disardan` ayrı bir kapıdır: başka script `yaz` fonksiyonunu göremez, ama olay nesnesinin değerleri zamanlanan çağrıya kopyalanır ([hata avı H4](../hata-avi/deger-sirasi.md)).
- Her `yaz` çağrısı bütün listeyi okuyup yeniden yazar. Saniyede bir iki olay için sorun değildir; her vuruşu kaydetmek istersen [büyük veri](../../rehberler/sistemler/buyuk-veri.md) rehberine bak.

## Kendini sına

1. Türe göre süzme ekle: "yalnızca giriş". Sayfa sayısı süzülmüş listeden hesaplanmalı.
2. Menüyü yalnızca yetkili açabilsin, ama `yaz` herkes için çalışsın.
3. Oyuncu ölümlerini kaydet: `player_death` tetikleyicisinde öldüreni `c.getObject()` ile yaz. Düşerek ölünce ne gelir? (`entity_death` oyuncular için çalışmaz.)
