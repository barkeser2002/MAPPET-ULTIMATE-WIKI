# Özel alan: İşlem limiti, sınırlar ve konsol

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](sinirlar.md) · [sonraki](sinirlar-3.md)

## Konsol mesajları

`print()` çıktısı ve hatalar yalnız senin konsoluna gelir. Editör açıkken satır, ekranın altında kısa bir süre görünür; hatada kodun ilgili satırı da işaretlenir. Hepsi **REPL (etkileşimli konsol)** simgesine basınca açılan ekranda durur. Satırın başında dosya adı, hatada satır numarası da yazar.

| Mesaj | Anlamı |
| --- | --- |
| Çok uzun sürdü ve kesildi. | Çalışma 250 ms'yi ya da kalan hakkını aştı. Çoğunlukla sonsuz döngüdür |
| Süre hakkı doldu, bu çalışma atlandı. | Zamanlayıcıyı seyrelt ya da işi böl |
| Durduruldu: üst üste çok uzun sürdü. Düzeltip "Çalıştır"a bas. | Bir dakikada beş kesilme oldu |
| Bu script'te ... adında bir fonksiyon yok. | Ayarda, komutta ya da eşyada yazan fonksiyon kodda yok |
| Başkası çalıştırmak istedi ama script'in ayarlarında bu kapalı. | **Başkaları için de çalışır** kapalı, bkz. [eşyaya koyma](esyaya-koyma.md) |
| Çok fazla satır yazıyor, bu saniyenin kalanı gösterilmedi. | Döngü içinde `print()` var |

Kodun kendi hataları için: [hata mesajları](../sss/hata-mesajlari.md). Hata metinleri ortak scripttekinden biraz farklı yazılabilir.
