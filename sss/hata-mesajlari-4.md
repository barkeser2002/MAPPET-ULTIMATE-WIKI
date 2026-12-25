# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 4/8 · [önceki](hata-mesajlari-3.md) · [sonraki](hata-mesajlari-5.md)

## Java'dan gelen hatalar

| Mesajda geçen | Anlamı | İlk bakılacak |
| --- | --- | --- |
| `NullPointerException` | Bir API çağrısına boş değer verildi. | Yanlış adla çağrılan yaratık ya da alınan iksir türü (ikisi de `null` döner), bulunamayan oyuncu. |
| `ClassNotFoundException` ya da sınıf süzgeci uyarısı | `Java.type` ile istenen sınıf yok ya da engelli. | [İzinli ve engelli sınıflar](../guvenlik/index.md) |
| `zararli imza` ya da `[Mappet-Guard]` | Güvenlik taraması scripti reddetti; kaydetmez de. | `java.net.URL`, `java.io.FileWriter`, `java.io.FileOutputStream` gibi ifadeleri yorumdan bile sil; internet için `c.httpGet`. [Kod taraması](../guvenlik/index-2.md) |
| `do not match any of its method signatures` | Yönteme yanlış sayıda ya da türde argüman verildi. | Argüman sayısı ve sırası; sayı yerine dizgi; `Number(...)` ve `Math.round(...)` ile çevir. |
| `ClassCastException` | Değer beklenen türde değil. | Oyuncu bekleyen yere başka varlık, eşya ya da blok bekleyen yere yazı. |
| `IllegalArgumentException` | Değer aralık dışında. | Örneğin `setDimension` yalnızca -1, 0 ve 1 kabul eder. |
| `IllegalStateException: Given object is null` | `scheduleScript` fonksiyon yerine başka bir şey aldı. | `scheduleScript(20, adim)` yerine `adim()` yazılmış. |
| `ConcurrentModificationException` | Gezilirken liste değişti. | Döngü içinde varlık silme ya da çağırma; önce topla, döngüden sonra uygula. |
| `StackOverflowError` | Fonksiyonlar birbirini durmadan çağırdı. | Bir sonraki başlık. |

`do not match` mesajı çağrıyı da yazar. API sayfasındaki imzayla yan yana koy: kaç değer istiyor, hangisi sayı, hangisi nesne?
