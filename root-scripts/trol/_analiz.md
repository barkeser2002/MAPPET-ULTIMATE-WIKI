# trol.js — analiz

[← trol.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Önce hedef seçilir, sonra hareket, görüntü, ses, mesaj ve eğlence sekmelerinden şakalar arka arkaya uygulanır. Hedef panelden çıkmadan değiştirilebilir.

## Giriş noktaları
- [main()](main.md): hedef seçme ekranını açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `YETKILILER` (`["oyuncuadi"]`): paneli kullanabilecek oyuncular (büyük/küçük harf fark etmez)
- `GUVENLI_DUSUS` (`true`): true: düşme riski olan trollerde hedefe kısa hasar koruması
- `SES_HACMI` (`5`): ses trollerinde ses şiddeti (hedefin yanında çalar)
- `K_HEDEF` (`"trol_hedef"`): OYUNCU state (panel sahibinde): seçili hedef adı
- `K_SEKME` (`"trol_sekme"`): OYUNCU state: açık sekme
- `K_DONGU` (`"trol_dongu"`): OYUNCU state: döngü sayacı (artırılınca eski döngüler durur)

## Dikkat
- Yalnızca `YETKILILER` listesindekiler kullanabilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Oyuncu seçme listesi ve arama kutusu](../../rehberler/arayuz/oyuncu-secici.md)
- [Sekmeli ve çok sayfalı panel](../../rehberler/arayuz/sekmeli-panel.md)
