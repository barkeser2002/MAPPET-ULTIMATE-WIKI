# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](hata-mesajlari.md) · [sonraki](hata-mesajlari-3.md)

| Mesajda geçen | Anlamı | İlk bakılacak |
| --- | --- | --- |
| `... is not a function` | O adda yöntem yok. | Yöntem adını [API'de](../wiki.md) ara. Java listesinde `filter`, `map` yoktur ([hata avı H7](../calismalar/hata-avi/java-listesi.md)). |
| `Cannot call undefined` | Var olmayan fonksiyon çağrıldı. | Fonksiyon adı; nesnede o adda alan yok. |
| `Unexpected token` ya da `Invalid JSON` | `JSON.parse` bozuk ya da boş metin aldı. | Kaydı okuyan satır ([hata avı H10](../calismalar/hata-avi/bos-json.md)). |

## Java'dan gelen hatalar

| Mesajda geçen | Anlamı | İlk bakılacak |
| --- | --- | --- |
| `NullPointerException` | Bir API çağrısına boş değer verildi. | Yanlış adla alınan parçacık ya da iksir türü (`null` döner), boş eşya, silinmiş varlık. |
| `ClassNotFoundException` ya da sınıf süzgeci uyarısı | `Java.type` ile istenen sınıf yok ya da engelli. | [İzinli ve engelli sınıflar](../guvenlik/index.md) |
| `do not match any of its method signatures` | Yönteme yanlış sayıda ya da türde argüman verildi. | Argüman sayısı ve sırası; sayı yerine dizgi; `Number(...)` ve `Math.round(...)` ile çevir. |
| `ClassCastException` | Değer beklenen türde değil. | Oyuncu bekleyen yere başka varlık, eşya bekleyen yere boş değer. |
| `ConcurrentModificationException` | Gezilirken liste değişti. | Döngü içinde varlık silme ya da çağırma; önce topla, döngüden sonra uygula. |

## Mesaj yok ama döngü durdu

Zamanlanmış fonksiyonda çıkan hata sohbete yazılmaz; o tur kesilir ve fonksiyon kendini yeniden zamanlayamadığı için döngü sessizce biter. Döngü gövdesini `try/catch` içine alıp hatayı günlüğe yaz: [hata yakalama](../rehberler/temeller/hata-yakalama.md).
