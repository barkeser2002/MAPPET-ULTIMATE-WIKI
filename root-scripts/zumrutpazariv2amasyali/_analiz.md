# zumrutpazariv2amasyali.js — analiz

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Eldeki eşya fiyat verilerek ilana konur. Satıcı çevrimiçiyse satışın zümrütü hemen verilir; çevrimdışıysa zümrüt ve süresi dolan eşya, sahibi oyuna girince ya da pazarı açınca teslim edilir. Geçmiş sekmesi kâr ve zarar özetini, süzgeçleri ve sayfaları gösterir.

## Giriş noktaları
- [main()](main.md): pazarı açar.
- [boot()](boot.md): oyuncu girişi tetikleyicisi; bekleyen zümrüt ve eşyaları teslim eder.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `CFG.currency` (`"minecraft:emerald"`): para birimi
- `CFG.maxListings` (`12`): oyuncu basina en fazla aktif ilan
- `CFG.maxPrice` (`20000`): tek ilan icin en yuksek fiyat
- `CFG.perPage` (`5`): sayfa basina ilan
- `CFG.taxPercent` (`0`): satis vergisi (%), 0 = vergi yok
- `CFG.ttlDays` (`7`): ilan suresi (gun), 0 = sinirsiz
- `CFG.featureCost` (`5`): vitrin ucreti (zumrut, odenen zumrut yok olur)
- `CFG.featureHours` (`24`): vitrin suresi (saat)
- `CFG.maxHistory` (`60`): oyuncu basina saklanan gecmis kaydi
- `CFG.histPerPage` (`8`): gecmis sekmesinde sayfa basina kayit
- `CFG.blockCreative` (`true`): creative moddakiler satis yapamasin (item kopyalama onlemi)
- `CFG.inventorySlots` (`36`): sadece ana envanter (0-35) satilabilir
- `CFG.admins` (`[]`): yonetici oyuncu adlari, ornek: ["Steve", "Alex"]

## Dikkat
- Dosya adında v2 yazsa da içerik v3 sürümüdür.

## İlgili rehberler
- [Sekmeli ve çok sayfalı panel](../../rehberler/arayuz/sekmeli-panel.md)
- [Renk ve çizim yardımcıları](../../rehberler/grafik/renk-yardimcilari.md)
- [Eşyayla ödeme ve satın alma](../../rehberler/envanter/esyayla-odeme.md)
