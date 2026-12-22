# athenaarena2.js — analiz

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Ürün resimleri scriptin içine piksel verisi olarak gömülüdür, ayrı dosya istemez. Ürünler ızgarada gezilir, seçilen ürün ayrıntı ekranında büyük gösterilir; fiyat sorma butonu çevrimiçi satıcıya bildirim gönderir ve 45 saniye bekleme süresi uygular.

## Giriş noktaları
- [main()](main.md): mağazayı açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [athenaToast()](athenaToast.md): ekran bildirimini kapatır.
- [athenaFx()](athenaFx.md): giriş ve geçiş animasyonları.

## Ayarlar
- `CONTACT` (`"SaticiAdi"`): fiyat icin gorusulecek kisi (oyuncu adi)
- `NOTIFY_COOLDOWN` (`45000`): "SaticiAdi'a bildir" bekleme suresi (ms)
- `IMG_BASE` (`""`): yuksek cozunurluklu resimlerin klasor URL'si (opsiyonel)

## Dikkat
- Dosya adı arena olsa da içerik mağazadır. Daha eski sürümü: [athenastore](../athenastore/index.md).
- Yaklaşık 105 KB'lık resim satırı sayfada kısaltıldı; tamamı ham dosyadadır.
- Yayınlanan kopyada satıcı adı `SaticiAdi` yer tutucusuyla değiştirildi.

## İlgili rehberler
- [Renk ve çizim yardımcıları](../../rehberler/grafik/renk-yardimcilari.md)
- [Panel çizimi: gölge, çerçeve, başlık](../../rehberler/grafik/panel-cizimi.md)
- [Tıklama alanı: ui.click](../../rehberler/grafik/tiklama-alani.md)
- [Resim ve ikon çizme](../../rehberler/grafik/resim-ve-ikon.md)
- [Mağaza vitrini: ürün listesi, favoriler, talep](../../rehberler/sistemler/magaza-vitrini.md)
