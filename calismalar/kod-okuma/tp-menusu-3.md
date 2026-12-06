# Kod okuma K2: Işınlanma menüsü (TP.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](tp-menusu-2.md) · [sonraki](tp-menusu-4.md)

5. Hiçbiri. `minecraft:note.bass`, `minecraft:mob.endermen.portal` ve `minecraft:mob.villager.no` eski sürümlerin ses adlarıdır; 1.12.2'deki karşılıkları `block.note.bass`, `entity.endermen.teleport`, `entity.villager.no`. Bilinmeyen ses adı hata değildir: sunucu paketi gönderir, oyuncunun oyunu sesi bulamaz ve susar. Doğru adlar: [ses adları](../../kopya-kagidi/efekt-adlari.md).
6. `main`: özne yok mu, oyuncu mu diye bakılmıyor ([H2](../hata-avi/ozne-yok.md)). `tpHandler`: `ctx.isClosed()` sınanmıyor ve `getLast()` değeri `String(...)` ile çevrilmeden karşılaştırılıyor. Menü kapanırken gelen çağrıda `last` hiçbir dalla eşleşmediği için sorun çıkmıyor; yine şans eseri.
7. Adı büyük küçük harfe bakmadan eşleştirmek için: oyuncu "ali" yazsa da "Ali" bulunur. Bedeli her aramada bütün listeyi gezmektir; bu ölçekte önemsizdir.
8. Kök bileşene göre. `main` başında kök 300x220 boyutunda ortaya sabitlenir (`root.rxy(0.5, 0.5).wh(300, 220).anchor(0.5, 0.5)`); çocukların oranı bu kutunun oranıdır. `rxy(0.5, 0.42)` kutunun yatay ortası ve yüksekliğinin yüzde 42'si demektir.

## Bu scriptten alınacaklar

- Sessiz hata en pahalı hatadır. Yanlış ses adı, eksik boyut, ekrana yansımayan veri: hiçbiri hata mesajı üretmez; ancak okuyarak ya da tek tek deneyerek bulunur.
- Sunucudaki veri ile ekrandaki görüntü ayrı şeylerdir; birini değiştirmek ötekini değiştirmez.
- "Şans eseri çalışıyor" ile "doğru" arasındaki fark, bir sonraki değişiklikte ortaya çıkar.
