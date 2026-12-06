# Kod okuma K1: Emote menüsü (codemanemote.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](emote-menusu.md)

4. Hiçbir şey; menü açık kalır. Birinci yer `handler` içindeki `if (!e || !e.olay) return;` satırı. İkincisi görseldir: kurarken `aktif` yanlışsa buton soluk renkle boyanır ve üzerine gelince tepki vermez.
5. Hayır. Script yalnızca `mp event trigger <oyuncu> <olay>` komutunu çalıştırır; animasyon Mappet panosunda hazırlanmış olaydadır. Menü ile içerik ayrıdır: yeni emote için panoda olay hazırlanır, scripte adı yazılır, bkz. [olay tetikleme](../../rehberler/sohbet-ve-komut/olay-tetikleme.md).
6. Bu üç yöntem her Mappet sürümünde yoktur. `transition` olmayan sürümde hata yutulur ve menü geçişsiz açılır. `hover` olmayan sürümde ise döngü ilk aktif butonda hata verir ve menü hiç açılmaz. Tutarlı olmak için o satır da `try` içine alınmalıydı.
7. Bozulmazdı ama şans eseri: `"em_kapat"` için `Number("kapat")` `NaN` verir, `EMOTELAR[NaN]` tanımsızdır ve `!e` denetimi fonksiyondan çıkarır; menü kapanmaz. Açık denetimi önce yazmak hem doğru davranışı hem niyeti gösterir.

## Bu scriptten alınacaklar

- İçerik bir tabloda, kod tablonun üstünde. Liste değişince kod değişmez.
- Boyutlar birbirinden hesaplanır; elle yazılmış tek "sihirli sayı" yoktur.
- Kimlik = önek + sıra. Önek (`em_`) başka menülerin kimlikleriyle çakışmayı da önler.

## Değiştir

1. Emote listesine "yalnızca yöneticiler" alanı ekle ve yetkisiz oyuncuda o butonu pasif göster, bkz. [yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md).
2. Art arda emote basmayı 2 saniyeyle sınırla ([B4](../baslangic/bekleme-sureli-sifa.md)).
3. Liste 12 satırı geçince panel ekrana sığmaz. İki sütuna böl: `i % 2` ve `Math.floor(i / 2)`.

Kaynak scriptler: [`codemanemote.js`](../../root-scripts/codemanemote/index.md)
