# Kod okuma K2: Işınlanma menüsü (TP.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](tp-menusu.md) · [sonraki](tp-menusu-3.md)

## Cevaplar

1. Tek bir state dizgisinde, virgülle ayrılmış adlar olarak. `pushHistory` yeni adı başa koyar, eski listeden aynı adı (büyük küçük harfe bakmadan) atar ve 5 adla sınırlar. Aynı ada yeniden ışınlanınca ad çoğalmaz, başa taşınır, bkz. [liste ve geçmiş](../../rehberler/veri-saklama/liste-ve-gecmis.md).
2. Oyuncu gittiği yere geri döner: buton iki nokta arasında gidip gelir. Işınlamadan hemen önceki `savePos(p)` şimdiki konumu "önceki konum" olarak yazar.
3. Boyut. Kayıt yalnızca `x,y,z` tutar. Nether'den ana dünyadaki birine ışınlanıp geri basan oyuncu, ana dünyada aynı koordinatlara gider. [O4](../orta/ev-komutu.md) boyutu da kaydedip karşılaştırır.
4. Değişmez. `getData()` sunucudaki kopyadır; ona yazmak oyuncunun ekranına bir şey göndermez. Kutu boş görünmeye devam eder ama "TP OL"a basılınca sunucudaki değer, yani geçmişten seçilen ad kullanılır. Script bu yüzden sohbete "yazıldı, TP OL'a bas" diye not düşüyor. Ekranı da güncellemek için `ctx.get("isim").label(ad)` gerekir, bkz. [canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md).
