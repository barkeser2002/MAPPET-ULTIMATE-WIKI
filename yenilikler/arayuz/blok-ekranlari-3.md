# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](blok-ekranlari-2.md) · [sonraki](blok-ekranlari-4.md)

## Bölge (Region)

- Bölge ayarları `GuiRegionEditor` ile yapılır ve Mappet paneli içindeki `region` paneline gider (`ClientHandlerEditRegion`). Bu dokümanda bölge editörünün alanları ayrıca anlatılmıyor.
- `TileRegion.update()` her tick çalışır, ama bölge kontrolü `region.update` tick'te bir yapılır (`Math.max(update, 1)`). Varsayılan `Region.update = 3`.
- Bir varlık bölgeye girince `region.delay` tick kadar bekler, sonra giriş tetikleyicisi çalışır (`InsideTracker.delay`). Bekleme bitmeden çıkarsa çıkış tetikleyicisi çalışmaz (`leave()` içinde `cancelDelay`).
- Varlık türü kısıtı yoktur: oyuncu dışındaki varlıklar da bölgeye girip çıkabilir (`getEntityFromUuid`).
- Oyuncu çıkış yapınca ya da boyut değiştirince `EventHandler.playerLeaves` içinden `TileRegion.forget(entity)` çağrılır. Oyuncu hâlâ çevrimiçiyse ve ölü ise içeride kalmış sayılır; diriltilince dışarıda görülünce çıkış tetikleyicisi çalışır.
- Bölge kontrolü önce kutu testi yapar, `region.isEnabled` (koşul/ifade) yalnızca içerideki adaylar için çalışır.

## Koşul modeli bloğu

- Blok her `frequency` tick'te bir, dünyadaki her oyuncu için model listesini değerlendirir (`TileConditionModel.updateServer`).
- Birden fazla koşul doğruysa listede en son doğru olanın morph'u seçilir (döngü her doğru morph'ta değiştirir).
- Sonuç, oyuncuya `PacketEditConditionModel` ile gönderilir. Morph değişmediyse atlanır, ama her 60 tick'te bir yeniden gönderilir (`tick % 60`).
- İstemcide blok yalnızca `updateMorph()` çalıştırır.
- Oyuncu çıkınca ya da başka dünyaya geçince `forget(UUID)` ile kaydı silinir.
