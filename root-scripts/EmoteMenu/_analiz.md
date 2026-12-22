# EmoteMenu.js — analiz

[← EmoteMenu.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Panel tek bir grafik katmanıyla çizilir; üstündeki tek tıklama alanından gelen koordinat hangi butona basıldığını belirler. Boş bırakılmış iki buton kendi emote'larınız için hazırdır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Dikkat
- Butonlar `Yat`, `Kalk`, `Otur` ve `Isaret` adlı Mappet olaylarını tetikler. Bu olaylar sunucunuzda yoksa butonlar bir şey yapmaz.
- scripts/ altındaki EmoteMenu ayrı bir scripttir.

## İlgili rehberler
- [Panel çizimi: gölge, çerçeve, başlık](../../rehberler/grafik/panel-cizimi.md)
- [Tıklama alanı: ui.click](../../rehberler/grafik/tiklama-alani.md)
