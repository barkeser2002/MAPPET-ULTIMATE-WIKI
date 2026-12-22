# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/7 · [sonraki](hata-mesajlari-2.md)

Mesajlar Nashorn'dan İngilizce gelir. Tam metin sürüme göre biraz değişebilir; aşağıda mesajın içinde geçen ayırt edici ifade yazıyor. `/mp script exec` ile çalıştırınca mesajın yanında satır ve sütun numarası da çıkar.

Bozuk satırın düzeltilmiş halini görmek istiyorsan: [hatalı satır, doğru satır](hatali-dogru.md).

## Yükleme hataları

Dosya hiç yüklenmez, hiçbir satır çalışmaz.

| Mesajda geçen | Anlamı | İlk bakılacak |
| --- | --- | --- |
| `Expected ... but found ...` | Sözdizimi hatası; dosya hiç yüklenmedi. | O satırda `=>`, ters tırnak, eksik parantez ya da virgül; eski sürümde `let`, `const`. [ES5 karşılıkları](../kopya-kagidi/es5-karsiliklari.md) |
| `Expected } but found eof` | Dosya bitti (`eof`), açılan `{` kapanmadı. | Hata son satırı gösterir ama eksik yukarıdadır. Son eklediğin fonksiyondan başla. |
| `Expected ident but found ...` | Ad olarak ayrılmış bir kelime kullanıldı. | `class`, `new`, `default`, `delete`, `in` değişken ya da fonksiyon adı olamaz. |
| `Missing close quote` | Açılan tırnak o satırda kapanmadı. | Yazının içindeki kesme işareti ya da tırnak: `"Ali'nin"` olur, `'Ali'nin'` olmaz. |
| `Invalid return statement` | `return` hiçbir fonksiyonun içinde değil. | Üstte fazladan bir `}` fonksiyonu erken kapatmıştır. |
| `Invalid left hand side for assignment` | `=` işaretinin soluna değer yazılamayan bir şey kondu. | `p.getHp() = 20` olmaz, `p.setHp(20)` olur. |
| `missing or has no main function` | Dosya var ama çağrılan fonksiyon içinde yok; ya da aşağıdaki yanıltan durum. | Tetikleyicideki ya da komuttaki fonksiyon adı. Devamında `No such function` yazar. |

Script **adı** yanlışsa mesaj çıkmayabilir, komut sessizce biter. Hiç tepki yoksa önce adı denetle.
