# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](blok-ekranlari-2.md)

(Kod yolları `src/main/java/mchorse/mappet/` altındadır.)

Harita yapımcısının dünyadaki özel blokları ayarladığı ekranlar. Blok ekranı, yaratıcı modda (creative) blok üzerine sağ tıklayınca açılır. Özel eşya/blok ekranı ise elindeki özel blok eşyasının ayarlarını düzenler. Sunucu sahibi ile oyuncu bu ekranları doğrudan kullanmaz; harita yapımcısı kullanır.

## Hangi blok hangi ekranı açar

| Blok (tile) | Ekran | Açılma koşulu (kod) | Sunucuya giden paket |
|---|---|---|---|
| Tetikleyici (`TileTrigger`) | `GuiTriggerBlockScreen` | Yaratıcı mod ve sneak basılı değil (`BlockTrigger.onBlockActivated`) | `PacketEditTrigger` |
| Yayıcı (`TileEmitter`) | `GuiEmitterBlockScreen` | Yaratıcı mod (sneak kontrolü yok) (`BlockEmitter.onBlockActivated`) | `PacketEditEmitter` |
| Özel işlevsellik (`TileCustomFunctionality`) | `GuiCustomFunctionalityBlockScreen` | Yaratıcı mod ve sneak basılı değil (`BlockCustomFunctionality.onBlockActivated`) | `PacketEditCustomFunctionality` |
| Bölge (`TileRegion`) | Mappet paneli içinde `region` paneli | Bölge paketi `open` ile gelir (`ClientHandlerEditRegion`) | Bölge paketi |
| Koşul modeli (`TileConditionModel`) | Mappet paneli içinde `conditionModel` paneli | `ClientHandlerEditConditionModel`, `isEdit` true ise | `PacketEditConditionModel` |
| Özel eşya/blok | `GuiCustomBlockScreen` | Elde özel blok eşyası varken "Open item editor" tuşu (varsayılan END) ve sunucu izni (`canEditCustomBlocks`) | `PacketCustomBlockInfo` |
