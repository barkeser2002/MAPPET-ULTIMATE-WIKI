# Rehber konusu: Arayüz (UI)

[← Rehberler](../index.md) · [← Master](../../wiki.md)

`mappet.createUI` ile menü açma. Çizim ve tuş atama: [grafik katmanları](../grafik/index.md). API: [IMappetUIBuilder](../../api/IMappetUIBuilder/index.md), [IMappetUIContext](../../api/IMappetUIContext/index.md), [UIComponent](../../api/UIComponent/index.md).

## Tarifler

- [İlk menü: buton, yazı kutusu ve handler](ilk-menu.md) (2 parça): En küçük çalışan menü
- [Yerleşim: rx, ry, wh, anchor](yerlesim.md) (2 parça): Bileşeni ekrana oranla ya da panele göre konumlandırma
- [Bileşenler ve değerlerini okuma](bilesenler.md) (2 parça): toggle, trackpad, stringList, textarea, icon; getData'dan doğru tiple okuma
- [Açık menüyü canlı güncelleme](canli-guncelleme.md) (2 parça): ctx.get ile bileşeni değiştirme, sendToPlayer ne zaman gerekir
- [Kapanışı yakalama ve menü ayarları](kapanis-ve-ayarlar.md) (2 parça): isClosed, paused, closable, geçiş ve buton animasyonları
- [Düzen kutuları: column, row, scroll](duzen-kutulari.md) (2 parça): Satır ve sütunla menü dizme
- [Oyuncu seçme listesi ve arama kutusu](oyuncu-secici.md) (2 parça): Çevrimiçi oyuncuları listeleme, arama, seçimi saklama
- [Sekmeli ve çok sayfalı panel](sekmeli-panel.md) (2 parça): Sayfayı state'te tutup menüyü yeniden kurma
- [Menüde eşya ve morph önizleme](onizleme.md) (2 parça): ui.item ve ui.morph ile eşya ikonu, dönen karakter önizlemesi
- [Arayüzü kaydet, adıyla aç](kayitli-arayuz.md) (3 parça): Kaydetme, mappet.getUI ile açma (1.3.38)
- [Kalıcı HUD gösterme](hud.md) (3 parça): setupHUD, changeHUDMorph, closeHUD; scriptle kaydetme

Alıştırmalar: [B7](../../calismalar/baslangic/ilk-menu.md), [O5](../../calismalar/orta/ayar-paneli.md), [İ3](../../calismalar/ileri/canli-menu.md), [P1](../../calismalar/projeler/hafiza-oyunu.md), [H8](../../calismalar/hata-avi/her-tusta-handler.md). Özet sayfası: [arayüz](../../kopya-kagidi/arayuz.md).
