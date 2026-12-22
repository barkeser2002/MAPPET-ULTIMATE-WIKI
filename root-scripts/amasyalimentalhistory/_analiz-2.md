# amasyalimentalhistory.js — analiz

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_analiz.md)

- `AYAR.maxBagSn` (`300`): bir bağlantı en fazla bu kadar sürer
- `AYAR.kalkan` (`{ "oyuncuadi": 3 }`): ZİHİN KALKANI: oyuncu -> 0..3 (kalkan kadar anı seviyesi şifreli kalır)
- `AYAR.korumali` (`["oyuncuadi"]`): makineye hiç bağlanamayacaklar
- `AYAR.sohbetKaydi` (`true`): sohbet satırları kaydedilsin mi
- `AYAR.sohbetMin` (`4`): bundan kısa mesajlar kaydedilmez
- `AYAR.konumAralikSn` (`30`): konum örnekleme aralığı

## Dikkat
- Oyuncuların sohbetini ve konumunu saklar. Kullanacaksanız sunucu kurallarınızda bunu duyurun.
- `SAHIPLER` ve `korumali` listelerindeki adlar yer tutucudur.

## İlgili rehberler
- [Menüde eşya ve morph önizleme](../../rehberler/arayuz/onizleme.md)
