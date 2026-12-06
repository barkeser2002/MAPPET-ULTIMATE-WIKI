# Kod okuma K4: Zincir kanca (zincirkanca.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](zincir-kanca-2.md)

**Düzey:** ileri · **Süre:** 45 dk · **Script:** [zincirkanca.js](../../root-scripts/zincirkanca/index.md) (233 satır) · **Önce yap:** [O2](../orta/sureli-dondurma.md), [O6](../orta/genisleyen-halka.md), [H5](../hata-avi/cift-dongu.md)

Bu script bu wiki'deki çalışmaların öğrettiği kalıpların neredeyse hepsini tek dosyada kullanıyor. Okurken her `return` satırında dur ve "burada ne temizlendi, ne temizlenmedi" diye sor.

## Sorular

1. `main` kancayı atmadan önce kaç denetim yapıyor? Bekleme süresi hangi satırda başlıyor ve neden orada?
2. Bekleme süresi ve kilit state'te değil `mappet.set` ile tutuluyor. Bunun iki sonucu ne?
3. `lock` değişkeninin değeri ne? Aynı değer üç ayrı iş görüyor; üçünü de bul.
4. `pull` ve `finish` fonksiyonları neden `main` fonksiyonunun içinde tanımlanmış?
5. Çekme döngüsü kaç farklı nedenle bitebilir? Hepsinde kilit serbest kalıyor mu?
6. `stalled` sayacı neyi ölçüyor? Eşik değerleri ne anlama geliyor?
7. Çekme hızı sabit değil. Uzaklığa göre nasıl değişiyor ve `lift` ne zaman devreye giriyor?
8. `applyHookMotion` içindeki `field_70133_I = true` satırı ne yapıyor? Riskli yanı ne?
9. `drawChain` zinciri düz bir çizgi olarak çizmiyor. Hangi satır onu sarkıtıyor?
