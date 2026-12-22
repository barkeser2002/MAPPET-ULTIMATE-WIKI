# zamantasi.js — üst seviye kod

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var SLOW_FACTOR = 0.2;         // yavaşlatma alanında mermi hızı çarpanı
var REC_EVERY = 4;             // geçmiş kayıt aralığı (tick)
var REC_RANGE = 32;            // kayıt menzili
var MAX_SAMPLES = 75;          // 75 örnek x 4 tick = 15 sn
var MAX_REWIND_ENTRIES = 12;
var PER_TICK = 70;             // tick başına en fazla blok işlemi
var MAX_USE_BLOCKS = 3000;
var FX_EVERY = 3;
var TARGET_RANGE = 30;
var RANGE = 40;
var BOSS_HP = 300;
var PROJECTILES = ["arrow", "spectral_arrow", "snowball", "fireball", "small_fireball", "egg"];
// renkler (0..1 RGB)
var C_GREEN = [0.15, 1.00, 0.35];
var C_LIME  = [0.60, 1.00, 0.40];
var C_GOLD  = [1.00, 0.85, 0.30];
var C_DEEP  = [0.03, 0.40, 0.12];
var C_WHITE = [0.90, 1.00, 0.90];
var PROTECTED = ["bedrock", "barrier", "command", "chest", "spawner", "portal", "gateway", "structure", "furnace", "hopper",
    "dispenser", "dropper", "sign", "banner", "skull", "shulker", "beacon", "enchanting", "brewing", "jukebox", "noteblock",
    "piston", "bed", "door", "anvil", "tnt", "cauldron", "flower_pot", "head", "lever", "button", "lava", "water"];
var SCOPES = ["Kendim", "Seçili hedef", "Bölgedeki herkes"];
// ------------------------- DURUM -------------------------------------
var S = {};
var hist = {};          // uniqueId -> { e, name, player, samples[], seen }
var freezes = [];       // donmuş bölgeler
var domes = [];         // yavaşlatma alanları
var rewinds = [];       // oynatılan geri sarmalar
var loops = [];         // Dormammu döngüleri
var applyB = [];        // uygulanacak blok grupları
var revertB = [];       // geri dönecek blok grupları
var changed = {};       // "x,y,z" -> { batch, orig, id }
var PL = {};
```
