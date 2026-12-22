# Örnek: Eşya yasağı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](esya-yasagi-2.md)

## Nasıl çalışır

- Oyuncu envanteri 41 yuvadır: 36 yuva çanta, 4 yuva zırh, 1 yuva ikinci el. `inv.size()` hepsini kapsar.
- Büyüler eşyada `ench`, büyülü kitapta `StoredEnchantments` listesinde durur. Bütün veriyi metin olarak aramak yanlış sonuç verirdi: örste adı `lvl:99s` yapılan sıradan bir eşya da silinirdi.
- Silinen eşya geri gelmez. Ender sandığının, shulker kutusunun ve yerdeki sandıkların içi taranmaz; oradaki eşya envantere alındığında yakalanır.

## Geliştirme fikirleri

- Eşyayı silmek yerine bir yetkili sandığına taşı.
- `p.getEnderChest()` envanterini de aynı `tara` fonksiyonuna ver.

## İlgili sayfalar

- [Envanter okuma](../../rehberler/envanter/envanter-okuma.md)
- [Envanter yedeği](envanter-yedegi.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
