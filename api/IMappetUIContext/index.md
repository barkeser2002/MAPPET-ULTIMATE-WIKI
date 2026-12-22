# IMappetUIContext

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Açık arayüzün bağlamı: hangi bileşen değişti, değeri ne ve ekranda ne güncellenecek.

- Nasıl alınır: `c.getSubject().getUIContext()` (arayüzün handler fonksiyonunda)
- [Tam örnek](_giris.md)
- Ayrıca bak: [Canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md) · [Bileşen değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- Özgün İngilizce Javadoc: [ai/api/IMappetUIContext.txt](../../ai/api/IMappetUIContext.txt)

## Olay

- [`getLast`](getLast.md): Son değişen bileşenin `id` değerini döndürür
- [`getData`](getData.md): Bileşen değerlerini tutan bileşiği döndürür; anahtarlar bileşen `id` değerleridir
- [`isClosed`](isClosed.md): Ekran az önce kapandı mı, söyler
- [`getHotkey`](getHotkey.md): Son basılan kısayolun `action` değerini döndürür; kısayola basılmadıysa boş metin
- [`getContext`](getContext.md): Son seçilen sağ tık menüsü öğesinin `action` değerini döndürür; seçilmediyse boş metin

## Güncelleme

- [`get`](get.md): Bileşeni `id` ile bulur; yoksa `null`
- [`sendToPlayer`](sendToPlayer.md): Bileşen değişikliklerini hemen oyuncuya gönderir
- [`notify`](notify.md): Açık ekranın sağ üstünde kısa bildirim gösterir (yeni sürüm)
