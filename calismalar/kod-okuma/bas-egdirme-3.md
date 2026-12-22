# Kod okuma K8: Baş eğdirme (Obey.js ve UnObey.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](bas-egdirme-2.md)

## Bu scriptten alınacaklar

- Döngünün durumu state'te ise her çağrı onu değiştirebilir. Bu bazen istenir, burada ise iki hatanın kaynağı.
- Durdurma sayıyı sıfırlayarak değil, döngünün baktığı bir işareti değiştirerek yapılır.
- Hareketin sonunda olay tetiklemek güzel bir ayrım: script zamanlamayı, Mappet panosu animasyonu ve sesi yönetir.

## Değiştir

1. Başlangıç açısını `s.getPitch()` ile al, sıçrama kalksın.
2. Jeton ekle: UnObey ve ikinci Obey eski döngüyü geçersiz kılsın.
3. Doğrusal inişi yumuşat: kalan açının beşte biri kadar in, 1 derecenin altında bitir.
