# /mp script komutları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](mp-script-komutlari-4.md)

## Sınırlar ve dikkat edilecekler

- Durdurma bellekte tutulur. Sunucu yeniden başlayınca bütün scriptler yeniden çalışır ve hata sayıları sıfırlanır.
- `eval` (REPL dahil) durdurulmuş kontrolünü atlar. `exec` ise durdurulmuş scripti reddeder.
- `disable` yalnızca var olan scriptleri kabul eder; geçici (inline trigger, zamanlanmış fonksiyon) kimlikler otomatik durdurulamaz.
- Durdurulmuş bir scripti çağıran script o çağrıda hata verir. Durdurulmuş scriptin zamanlanmış fonksiyonları da çalışmaz.
- `reload *` bütün scriptlerin hata sayılarını sıfırlar ama durdurmaları kaldırmaz. Durdurulmuş script `reload` ile yeniden çalışmaz; `enable` gerekir.
- `dts` dosyayı `config/mappet/` altına yazar, scriptler klasörüne değil (scripts klasöründe `.json` olmayan her dosya bütünlük listesinde script sayılır).
- Oyuncuya gösterilen listeler 50 satırla sınırlıdır; tam liste için sunucu konsolu kullanılmalıdır. `list` ve sekme tamamlama yalnız `.json` ayar dosyası olan scriptleri gösterir; klasöre elle konmuş tek başına bir `.js` dosyası listede çıkmaz ama 1.3.22 ve üstünde `exec` ile çalışır.
