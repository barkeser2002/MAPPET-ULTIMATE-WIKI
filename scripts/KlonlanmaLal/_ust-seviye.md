# KlonlanmaLal.js — üst seviye kod

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
// Klonlanma - Mappet 1.12.2 / Nashorn
// Chat trigger: Player Chat -> this script -> main
//
// Komutlar:
//   !klon             varsayilan sayida klon cikarir
//   !klon 6           6 klon cikarir
//   !klon temiz       klonlari siler
//   !klon yenile 4    temizleyip tekrar cikarir
//
// Direct trigger:
//   main, start, temizle, klonLoop

var OWNER = "Si0n";
var OWNER_ALIASES = ["Si0n"];

var DEFAULT_COUNT = 4;
var MAX_COUNT = 16;
var LOOP_INTERVAL = 1;
var MORPH_SYNC_INTERVAL = 5;
var ITEM_SYNC_INTERVAL = 10;
var EFFECT_SYNC_INTERVAL = 20;
var CLONE_RADIUS = 1.45;
var FOLLOW_SMOOTH = 0.42;
var IDLE_SMOOTH = 0.28;

var STATE_KEY = "klonlanma_state_v1";
var RUN_KEY = "klonlanma_run_v1";
var NPC_ID = "mappet_clone_runtime";
var CLONE_MARK = "mappet_runtime_clone";

var EntityNpc = Java.type("mchorse.mappet.entities.EntityNpc");
var Npc = Java.type("mchorse.mappet.api.npcs.Npc");
var NpcState = Java.type("mchorse.mappet.api.npcs.NpcState");
var ScriptNpc = Java.type("mchorse.mappet.api.scripts.code.entities.ScriptNpc");
var MorphUtils = Java.type("mchorse.metamorph.api.MorphUtils");
var PotionEffect = Java.type("net.minecraft.potion.PotionEffect");
var JFloat = Java.type("java.lang.Float");
```
