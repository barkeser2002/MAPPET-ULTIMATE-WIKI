# Çalışma B13: Elindeki eşyayı tanı

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](elindeki-esya.md)

## Neden böyle

- Denetim sırası: önce boş mu, sonra kimlik. Boş eşyanın kimliği `minecraft:air` gelir; boşluk denetimi olmasa script "Hava x0" yazardı.
- `getDisplayName()` renk kodlarını ve oyuncunun örsle verdiği adı içerir. Eşyayı **tanımak** için ada bakma, kimliğe bak; ad değişebilir.
- Hiç özelliği olmayan düz bir kılıcın etiket verisi (NBT) yoktur ve `setUnbreakable` böyle bir eşyada sessizce hiçbir şey yapmaz. `hasData` satırı önce boş bir etiket koyar. `addLore` için de aynısı geçerlidir; `setDisplayName` ise etiketi kendisi oluşturur.
- `setMainItem(esya)` değişen eşyayı ele geri koyar. Eşya nesnesini değiştirmek çoğu zaman yeter, ama geri yazmak değişikliğin oyuncunun ekranına da ulaşmasını garantiler.

## Kendini sına

1. Bedeli seviye yerine 3 elmas yap ([envanter okuma](../../rehberler/envanter/envanter-okuma.md) tarifindeki `say` ve `dus`).
2. Güçlendirilen kılıca açıklama satırı ekle: `§6<ad> tarafından güçlendirildi`. İkinci kez çalıştırınca satır iki kez yazılır mı? Neden?
3. Elindeki eşyanın bir kopyasını ver (`esya.copy()`). Kopyalamadan `p.giveItem(esya)` yazmak ne yapar? Kim için tehlikelidir?
