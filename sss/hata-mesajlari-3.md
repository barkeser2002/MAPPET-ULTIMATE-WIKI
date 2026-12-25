# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/8 · [önceki](hata-mesajlari-2.md) · [sonraki](hata-mesajlari-4.md)

## Çalışma hataları

| Mesajda geçen | Anlamı | İlk bakılacak |
| --- | --- | --- |
| `"x" is not defined` | Öyle bir değişken ya da fonksiyon yok. | Yazım hatası; büyük ve küçük harf; başka fonksiyonun içindeki değişken; kütüphane scripti eklenmemiş; `console`, `setTimeout` gibi burada olmayan adlar. |
| `null has no such function "send"` | Boş değerin üstünde çağrı yapıldı. | Soldaki değer neden boş: subject yok, oyuncu çevrimdışı, ışın bir şeye çarpmadı, `ctx.get` bileşeni bulamadı. |
| `Cannot get property "x" of null` | Boş değerden alan okundu. | Aynı: bir önceki çağrının sonucu sınanmamış. |
| `Cannot read property "x" from undefined` | Tanımsız değerden alan okundu. | Dizide olmayan sıra, nesnede olmayan anahtar, verilmemiş argüman, değer döndürmeyen fonksiyon ([hata avı H19](../calismalar/hata-avi/return-satiri.md)). |
| `Cannot set property "x" of ...` | Boş ya da tanımsız değere alan yazıldı. | Tablodaki kayıt henüz oluşturulmamış: önce `tablo[ad] = {}`. |
| `... is not a function` | O adda yöntem yok. | Yöntem adını [API'de](../wiki.md) ara. Java listesinde `filter`, `map` yoktur ([hata avı H7](../calismalar/hata-avi/java-listesi.md)). |
| `Cannot call undefined` | Var olmayan fonksiyon çağrıldı. | Fonksiyon adı; nesnede o adda alan yok. |
| `Unexpected token` ya da `Invalid JSON` | `JSON.parse` bozuk ya da boş metin aldı. | Kaydı okuyan satır ([hata avı H10](../calismalar/hata-avi/bos-json.md)). |

"null" ile "undefined" ayrı ipuçlarıdır: `null` çoğu zaman Mappet'ten gelir ("aradığın yok"), `undefined` çoğu zaman kendi kodundan ("böyle bir alan ya da eleman yok").
