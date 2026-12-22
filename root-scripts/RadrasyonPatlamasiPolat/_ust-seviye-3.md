# RadrasyonPatlamasiPolat.js — üst seviye kod

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_ust-seviye-2.md)

```javascript
var PARCACIK_OYUNCU = 10;        // Her döngüde oyuncuların etrafında çıkan parçacık sayısı
var KORUMA_SURE_TICK = 60;       // MUAF oyunculara verilen Direnç V her döngüde bu kadar tick'e yenilenir
// Bu bloklara dokunulmaz (içerik/veri tutanlar)
var KORUNANLAR = ["bedrock", "barrier", "chest", "furnace", "hopper", "dispenser", "dropper", "shulker",
    "command_block", "sign", "banner", "skull", "bed", "beacon", "brewing_stand", "jukebox", "enchanting_table",
    "ender_chest", "anvil", "flower_pot", "end_portal", "end_gateway", "mob_spawner", "structure_block",
    "daylight_detector", "noteblock", "piston_head", "piston_extension", "lit_furnace", "trapped_chest"];
// ---------------------------------------------------
//  MUAF OYUNCULARI KORU (v2)
// ---------------------------------------------------
```
