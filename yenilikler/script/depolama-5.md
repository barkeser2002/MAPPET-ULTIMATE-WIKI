# Script kalıcı depolama (script storage)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](depolama-4.md)

## Sınırlar ve dikkat edilecekler

- Script başına toplam boyut yaklaşık 1 MiB. Boyut, her girdi için `anahtar (UTF-8 bayt) + değerin metni (UTF-8 bayt) + 8 bayt` olarak hesaplanır; tam JSON dosya boyutu ile birebir aynı değildir.
- Limit aşılan `set` çağrısı script hatası üretir ve hiçbir değeri değiştirmez. Script'te bu çağrıyı `try/catch` ile yakalamak isteyebilirsiniz.
- Bir script'in depolaması diğer script'lerden görünmez. Script'ler arası veri paylaşımı için bu depolama uygun değildir (başka bir yol gerekir).
- Script dosyasını yeniden adlandırmak veya taşımak, o script'in eski depolamasını yeni kimlikle ayırır; eski dosya `script_data` klasöründe kalır.
- Sunucu düzgün kapanınca bekleyen değişiklikler yazılır. Çökme ya da sürecin zorla kapatılması son 5 saniyedeki değişiklikleri kaybettirebilir.
- Dosyanın içeriği bozuksa (geçersiz JSON) depolama boş yüklenir; sonraki yazmada bozuk içerik `.bak` dosyasına alınır. Dosya hiç okunamazsa çağrı script hatası verir.
