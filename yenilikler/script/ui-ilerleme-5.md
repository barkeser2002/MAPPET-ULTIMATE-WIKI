# İlerleme çubuğu (progress bar) bileşeni

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](ui-ilerleme-4.md)

## Arayüz nasıl çalışır

- Sunucuda `UIProgressComponent` tutulur; istemcide `GuiUIProgressElement` çizer.
- Çizim: önce boş kısım (`hasBackground` açıksa), sonra dolu kısım, en sonda etiket ortalanarak çizilir. Dolu kısmın genişliği (ya da yüksekliği, `vertical` ise) `round(boyut * değer)` pikseldir.
- `smooth` açıkken çubuk her karede hedefe doğru yaklaşır. Yarı yol süresi yaklaşık 60 ms'dir (`UIProgressMath.HALF_LIFE`). Yakınlık 0,001 altına düşünce hedef değere tam oturur. Animasyon yalnız çizim (`draw`) çağrıldıkça ilerler.
- Değer değişikliği `Value` anahtarıyla paketlenir; yalnız değişen özellikler gönderilir.
- Etiket her zaman ortalanır. `labelAnchor` bu bileşen için yoktur.

## Sınırlar ve dikkat edilecekler

- Değer 0–1 arasında kırpılır. 0–100 gibi bir ölçek kullanıyorsan kendin 0–1'e çevir (`value / 100`).
- `smooth(true)` iken değeri hemen `0`'a çekip sonra `1`'e çekmek kayma animasyonu nedeniyle görünmeyebilir; kesin atlama için `smooth(false)` kullan.
- `barColor` ve `trackColor` yalnız tam sayı hex değerle çalışır; metin (ör. `"#44cc44"`) verilemez.
- Çubuğu işleyicide değiştirmek için `id` mutlaka verilmelidir; yoksa `get` `null` döner.
- Etiket metni ile değer ayrı tutulur: `value` çubuğu doldurur, yüzde metnini sen `label` ile yazarsın.
- Kayıt ve dönüşüm: UI script'i dışa aktarılırken (`UIScriptExporter`) değer 0 değilse `value`, `barColor`, `trackColor` (varsayılandan farklıysa), `hasBackground(false)`, `vertical(true)`, `smooth(false)` yazılır. İçe aktarma (`UIScriptImporter`) `progress`, `value`, `barColor`, `trackColor`, `hasBackground`, `vertical`, `smooth` çağrılarını tanır.
