# zamankontrol.js — analiz

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yarıçap içindeki varlıkların konum geçmişi düzenli kaydedilir ve geri sararken tersten oynatılır. Durdurma süreli ya da süresiz olabilir. Etkilenmeyecek oyuncular ayarlardan seçilir.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [zsGiris()](zsGiris.md): oyuncu girişi tetikleyicisi; takılı kalan hız ve kilidi temizler.

## Ayarlar
- `YARICAP_VARSAYILAN` (`30`): etki yarıçapı (panelden değiştirilebilir)
- `KAYIT_ARALIGI_TICK` (`2`): zamangaç kayıt aralığı (1 kare = 2 tick)
- `MAKS_KAYIT` (`1200`): kare sayısı: 1200 kare = 2 dakikalık geçmiş
- `KARE` (`9`): bir karedeki sayı adedi
- `MORPH_KONTROL_ARALIGI` (`5`): morph her 5 karede bir kontrol edilir
- `DONMA_SURESI_TICK` (`72000`): felç efekti süresi (zaman açılınca kaldırılır)
- `DONDU_DONGU_TICK` (`4`): zaman durmuşken kontrol aralığı

## Dikkat
- İlk kullanımda şifre sorar. `SIFRE_TUZ` ve `SIFRE_HASH` yer tutucuyla değiştirildi; kendi tuzlu SHA-256 özetinizi yazmadan panel açılmaz.

## İlgili rehberler
- [Yetki kontrolü: scripti kim kullanabilir](../../rehberler/temeller/yetki-kontrolu.md)
