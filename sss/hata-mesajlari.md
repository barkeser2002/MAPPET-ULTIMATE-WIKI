# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](hata-mesajlari-2.md)

Mesajlar Nashorn'dan İngilizce gelir. Tam metin sürüme göre biraz değişebilir; aşağıda mesajın içinde geçen ayırt edici ifade yazıyor. `/mp script exec` ile çalıştırınca mesajın yanında satır ve sütun numarası da çıkar.

## Yükleme hataları

| Mesajda geçen | Anlamı | İlk bakılacak |
| --- | --- | --- |
| `Expected ... but found ...` | Sözdizimi hatası; dosya hiç yüklenmedi. | O satırda `let`, `const`, `=>`, ters tırnak, eksik parantez ya da virgül. [ES5 karşılıkları](../kopya-kagidi/es5-karsiliklari.md) |
| `missing or has no main function` | Script ya da fonksiyon bulunamadı. | Scriptin adı, tetikleyicideki fonksiyon adı. |

## Çalışma hataları

| Mesajda geçen | Anlamı | İlk bakılacak |
| --- | --- | --- |
| `"x" is not defined` | Öyle bir değişken ya da fonksiyon yok. | Yazım hatası; büyük ve küçük harf; kütüphane scripti eklenmemiş; `console`, `setTimeout` gibi burada olmayan adlar. |
| `null has no such function "send"` | Boş değerin üstünde çağrı yapıldı. | Soldaki değer neden boş: subject yok, oyuncu çevrimdışı, ışın bir şeye çarpmadı, `ctx.get` bileşeni bulamadı. |
| `Cannot get property "x" of null` | Boş değerden alan okundu. | Aynı: bir önceki çağrının sonucu sınanmamış. |
| `Cannot read property "x" from undefined` | Tanımsız değerden alan okundu. | Dizide olmayan sıra, nesnede olmayan anahtar, verilmemiş argüman. |
