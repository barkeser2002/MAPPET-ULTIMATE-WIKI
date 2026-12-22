# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](blok-ekranlari-3.md) · [sonraki](blok-ekranlari-5.md)

## Bölge (Region)

- Bölge ayarları `GuiRegionEditor` ile yapılır ve Mappet panelindeki Bölgeler panelinde açılır (`ClientHandlerEditRegion`). Alanların listesi [Bölgeler paneli](ayarlar-loglar-bolgeler-3.md) sayfasındadır.
- `TileRegion.update()` her tick çalışır, ama bölge kontrolü `region.update` tick'te bir yapılır (`Math.max(update, 1)`). Varsayılan `Region.update = 3`.
- Bir varlık bölgeye girince `region.delay` tick kadar bekler, sonra giriş tetikleyicisi çalışır (`InsideTracker.delay`). Bekleme bitmeden çıkarsa çıkış tetikleyicisi çalışmaz (`leave()` içinde `cancelDelay`).
- Varsayılan olarak yalnızca oyuncular denetlenir. "Varlıkları kontrol et" (`checkEntities`, varsayılan kapalı) açılırsa oyuncu dışındaki varlıklar da bölgeye girip çıkabilir. İzleyici modundaki oyuncular sayılmaz.
- Oyuncu çıkış yapınca ya da boyut değiştirince `EventHandler.playerLeaves` içinden `TileRegion.forget(entity)` çağrılır. Oyuncu hâlâ çevrimiçiyse ve ölü ise içeride kalmış sayılır; diriltilince dışarıda görülünce çıkış tetikleyicisi çalışır.
- Bölge kontrolü önce kutu testi yapar, `region.isEnabled` (koşul/ifade) yalnızca içerideki adaylar için çalışır.
