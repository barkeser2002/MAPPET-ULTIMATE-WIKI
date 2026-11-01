# TelekinesiLal.js — üst seviye kod

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kisil Telekinezi - Mappet 1.12.2 / Nashorn
// Direct execute: this script -> main
// Click trigger: Scripted item interact/attack -> this script -> click
//
// Kullanim:
//   main   baktigin oyuncuyu tutar
//   click/use/interact/rightClick  tuttugun oyuncuyu firlatir

var OWNER = "Si0n";
var OWNER_ALIASES = ["Si0n"];

var STATE_KEY = "kisil_telekinezi_state_v1";
var LOOP_INTERVAL = 1;
var RESTORE_INTERVAL = 10;

var LOOK_RANGE = 28.0;
var HOLD_DISTANCE = 5.2;
var HOLD_SIDE_SWAY = 0.12;
var HOLD_HEIGHT = 1.15;
var THROW_DISTANCE = 72.0;
var THROW_TICKS = 34;
var RESTORE_TICKS = 1200; // 1 dakika
var HOLD_BREAKS_PER_TICK = 10;
var THROW_BREAKS_PER_TICK = 54;

var SOUND_START = "minecraft:entity.evocation_illager.prepare_attack";
var SOUND_HOLD = "minecraft:block.enchantment_table.use";
var SOUND_BREAK = "minecraft:block.stone.break";
var SOUND_THROW = "minecraft:entity.evocation_illager.cast_spell";
var SOUND_RELEASE = "minecraft:entity.endermen.teleport";
var SOUND_RESTORE = "minecraft:block.portal.travel";

var PROTECTED_BLOCKS = {
    "minecraft:air": true,
    "minecraft:bedrock": true,
    "minecraft:barrier": true,
    "mappet:trigger": true,
    "mappet:region": true
};
```
