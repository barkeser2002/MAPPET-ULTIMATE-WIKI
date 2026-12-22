# TelsizByPolat.js — analiz

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Her oyuncunun bir numarası vardır; mesajlar numaraya gönderilir ve sunucu state'inde saklanır. En yeni mesaj en üstte durur, eskilere kaydırma çubuğu ya da fare tekerleğiyle bakılır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `MAKS_MESAJ_UZUNLUK` (`500`): tek mesajın en fazla karakteri
- `MAKS_SAKLANAN_MESAJ` (`100`): bir sohbette saklanan son mesaj sayısı
- `MAKS_KAYIT_KARAKTER` (`28000`): bir sohbet kaydının toplam karakter sınırı (kayıt güvenliği)
- `YENI_MESAJ_USTTE` (`true`): true: en yeni mesaj üstte (kutu açılınca hemen görünür)
- `MAKS_GRUP_UYE` (`8`): bir grupta kurucu dahil en fazla kişi
- `MAKS_GRUP_SAYISI` (`5`): bir oyuncunun üye olabileceği en fazla grup
- `MAKS_SOHBET_LISTESI` (`8`): Sohbetlerim'de gösterilen en fazla kişi

## Dikkat
- Mesajlar 500 karaktere kadar olabilir ve kutuda satırlara bölünür.

## İlgili rehberler
- [Liste ve geçmiş tutma](../../rehberler/veri-saklama/liste-ve-gecmis.md)
