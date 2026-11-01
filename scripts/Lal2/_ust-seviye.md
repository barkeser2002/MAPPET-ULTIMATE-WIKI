# Lal2.js — üst seviye kod

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kapla - Mappet 1.12.2 / Nashorn
// Chat trigger: message event -> this script -> main
//
// Komut:
//   Kapla
//   Kapla <block_id> [meta]
//   Kapla reset
// Ornek:
//   Kapla minecraft:stone
//   Kapla stone 1
//   Kapla biomesoplenty:mud

var OWNER = "Si0n";
var RADIUS = 40;
var SPREAD_TICKS = 200;       // 10 saniye
var HOLD_TICKS = 3600;        // 3 dakika
var HOLD_CHECK_INTERVAL = 10;
var RESTORE_INTERVAL = 1;
var STATE_KEY = "kapla_yayilim_running_v1";
var PHASE_KEY = "kapla_yayilim_phase_v1";
var PULL_KEY = "kapla_yayilim_pull_v1";

var SOUND_GROW = "minecraft:block.chorus_flower.grow";
var SOUND_PLACE = "minecraft:block.stone.place";
var SOUND_START = "minecraft:block.beacon.activate";
var SOUND_DONE = "minecraft:block.beacon.deactivate";
var SOUND_RESTORE = "minecraft:block.enchantment_table.use";
var SOUND_PULL = "minecraft:block.portal.travel";
```
