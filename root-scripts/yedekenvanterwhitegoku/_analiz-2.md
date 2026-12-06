# yedekenvanterwhitegoku.js — analiz

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_analiz.md)

## Nasıl çalışır
1. [openBag()](openBag.md) paneli çizer: iki ızgara ([drawBagSlot()](drawBagSlot.md)), miktar butonları (hepsi, yarısı, bir tane) ve tek bir tıklama alanı.
2. [clickedSlot()](clickedSlot.md) tıklama koordinatını yuvaya çevirir: hangi ızgara, kaçıncı yuva.
3. [handleBagSlot()](handleBagSlot.md) ilk tıklamada kaynağı ve o anki parmak izini kaydeder. İkinci tıklama aynı ızgaradaysa kaynak değişir, diğer ızgaradaysa aktarım başlar.
4. [transferBag()](transferBag.md) aktarımdan önce denetler: kaynak hâlâ aynı eşya mı, hedefte farklı bir eşya var mı, hedef yığın dolu mu. Aynı eşyaysa yığına ekler.
5. Önce envanter yuvası yazılır ve geri okunup doğrulanır, sonra `PlayerPersisted` güncellenir. Hata olursa envanter yuvası ve etiket eski haline döndürülür.

## Dikkat
- Parmak izi denetimi kopyalamayı önler: oyuncu kaynağı seçtikten sonra eşyayı başka yere taşırsa aktarım "Kaynak eşya değişti" diye iptal olur.
- İki farklı eşyanın aynı olup olmadığı adetleri 1'e eşitlenip karşılaştırılarak bulunur ([withCount()](withCount.md)); büyüsü ya da adı farklı eşyalar birleşmez.
- `PlayerPersisted` Forge'un ölümde koruduğu etikettir; doğrudan varlık verisine yazılan başka etiketler ölümde silinebilir.

## İlgili rehberler
- [Oyuncunun kalıcı NBT verisine yazma](../../rehberler/veri-saklama/oyuncu-nbt.md)
- [Eşya kaydetme ve geri yükleme](../../rehberler/envanter/esya-kaydetme.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
