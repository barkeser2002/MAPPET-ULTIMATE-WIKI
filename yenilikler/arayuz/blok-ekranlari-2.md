# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](blok-ekranlari.md) · [sonraki](blok-ekranlari-3.md)

## Hangi blok hangi ekranı açar

| Blok (tile) | Ekran | Açılma koşulu (kod) | Sunucuya giden paket |
|---|---|---|---|
| Tetikleyici (`TileTrigger`) | `GuiTriggerBlockScreen` | Yaratıcı mod ve sneak basılı değil (`BlockTrigger.onBlockActivated`) | `PacketEditTrigger` |
| Yayıcı (`TileEmitter`) | `GuiEmitterBlockScreen` | Yaratıcı mod (sneak kontrolü yok) (`BlockEmitter.onBlockActivated`) | `PacketEditEmitter` |
| Özel işlev bloğu (`TileCustomFunctionality`, bu sayfada özel işlevsellik) | `GuiCustomFunctionalityBlockScreen` | Yaratıcı mod ve sneak basılı değil (`BlockCustomFunctionality.onBlockActivated`) | `PacketEditCustomFunctionality` |
| Bölge (`TileRegion`) | Mappet paneli içinde Bölgeler paneli | Yaratıcı mod (sneak kontrolü yok) (`BlockRegion.onBlockActivated`) | `PacketEditRegion` |
| Koşul modeli (`TileConditionModel`) | Mappet paneli içinde Koşul modelleri paneli | Yaratıcı mod (sneak kontrolü yok) (`BlockConditionModel.onBlockActivated`) | `PacketEditConditionModel` |
| Özel eşya/blok | `GuiCustomBlockScreen` | Elde özel blok eşyası varken "Open item editor" tuşu (varsayılan END) ve sunucu izni (`canEditCustomBlocks`) | `PacketCustomBlockInfo` |
