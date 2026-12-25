# Rehber: Event'i scriptle oluştur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](event-olusturma-4.md)

## Sık takılınan yerler

| Belirti | Neden |
| --- | --- |
| `Nothing was added to the builder` | Kurucuya hiç adım eklemeden kaydetmeye çalıştın. |
| `Nothing runs after the step "cancel": add it last` | `cancel()` ardına adım yazdın. |
| Event yarıda kesiliyor | Bir komut başarısız oldu ya da tek değerli koşul doğru çıkmadı. |
| Koşul hiç doğru çıkmıyor | İfadede yazım hatası var. Kaydederken hata vermez, yanlış sayılır; hata yalnız sunucu günlüğüne düşer. |
| `... is open in the dashboard of ...` | Event panelde birinin önünde açık. Kapatınca yeniden dene. |

Öteki hatalar: [hata mesajları](../../sss/hata-mesajlari.md).

Bu sayfadaki bekleme, koşul, iptal ve fonksiyon çağırma oyunda denendi. `gunluk_odul`, `odul`, `kapi` ve `duyuru` parçaları örnek olsun diye yazıldı, oyunda ayrıca çalıştırılmadı.

## İlgili sayfalar

- Başvuru: [scriptten event, arayüz ve tetik oluşturma](../../yenilikler/script/icerik-api.md)
- Bütün adımlar: [tetik adımları](../../kopya-kagidi/tetik-adimlari.md)
- Event yerine script içinde bekletme: [döngü kurma](../zamanlama/dongu-kurma.md)
