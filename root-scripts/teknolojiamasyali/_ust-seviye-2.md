# teknolojiamasyali.js — üst seviye kod

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var SKILL_FACTOR = [1.0, 0.7, 0.45];     // hack gücüne göre süre çarpanı
var HACK_BASE = { device: 40, robot: 80 };   // tick
var AGGRO_FOLLOW = 16, AGGRO_HOLD = 8, AGGRO_ATTACK = 40;
var TARGET_RANGE = 30;
var RANGE = 40;
var BOSS_HP = 300;
var DEVICE_NAMES = {
    iron_door: "Demir Kapı", iron_trapdoor: "Demir Kapak", redstone_lamp: "Lamba", piston: "Piston", dispenser: "Dağıtıcı",
    dropper: "Bırakıcı", noteblock: "Nota Bloğu", golden_rail: "Güç Rayı", activator_rail: "Aktivatör Ray"
};
var FORBIDDEN_NEAR = ["tnt", "command_block"];
var ROBOT_TYPES = ["iron_golem", "snowman", "shulker", "endermite", "silverfish"];
var ROBOT_TAGS = ["robot", "doom_bot"];
// renkler (0..1 RGB)
var C_CYAN = [0.10, 0.90, 1.00];
var C_BLUE = [0.10, 0.40, 1.00];
var C_MAG  = [1.00, 0.20, 0.80];
var C_WHITE = [0.85, 1.00, 1.00];
var C_DEEP = [0.02, 0.25, 0.35];
var GLITCH_TEXT = ["ERROR 0x7F3A: GÖRÜNTÜ BOZULDU", "BAĞLANTI KOPTU...", "SİSTEM ELE GEÇİRİLDİ", "ŞİFRELEME ÇÖKTÜ", "YETKİSİZ ERİŞİM", "VERİ SIZINTISI"];
// ------------------------- DURUM -------------------------------------
var S = {};
var PL = {};
var glitches = [];     // parazit / alarm işleri
var empLocks = [];     // EMP ile kapatılan robotlar
var looping = false;
var gt = 0;
var nid = 0;
var DIRS = ["K", "KD", "D", "GD", "G", "GB", "B", "KB"];
var NEIGH = [[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, -1, 0]];
// ---------------------------------------------------------------------
//  ARAYÜZ
// ---------------------------------------------------------------------
var PW = 340, PH = 244;
var K_BORDER = argb(255, 30, 190, 225);
var K_MAG = argb(255, 255, 60, 200);
```
