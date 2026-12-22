# spatial_interference.js — analiz

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yönetim panelinden bölge tanımlanır, şiddeti ve efektleri ayarlanır. Döngü oyuncuların merkeze uzaklığını ölçer ve buna göre tam ekran bozulma, ses ya da yazı gönderir.

## Giriş noktaları
- [main()](main.md): yönetim panelini açar.
- [bolgeGiris()](bolgeGiris.md): Mappet bölgesinin giriş tetikleyicisi.
- [bolgeCikis()](bolgeCikis.md): Mappet bölgesinin çıkış tetikleyicisi.
- [panelHandler()](panelHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `YETKILILER` (`["oyuncuadi"]`): Yönetim paneline erişenler (büyük/küçük harf fark etmez)
- `UI_PARAZIT` (`true`): Tam ekran parazit (UI) efekti açık mı? Kapalıysa sadece ses/kod/titreme
- `HAFIF_MOD` (`false`): true: ekran efektleri daha sönük ve daha yavaş
- `ADIM_TICK` (`4`): Konum kontrol sıklığı (tick). 4 = saniyede 5 kez
- `K_VERI` (`"si_veri"`): Sunucu state: bölgeler + ayar
- `P_NAV` (`"si_nav"`): Oyuncu state: panel durumu
- `P_MUAF` (`"si_muaf"`): Oyuncu state: 1 = ekran efektlerini kapattı

## Dikkat
- Panele yalnızca `YETKILILER` listesindekiler girer.
- Yanıp sönen görüntü içerir; oyunculara önceden haber verin.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Ses çalma](../../rehberler/efektler/ses-calma.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
