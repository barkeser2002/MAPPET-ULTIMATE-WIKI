# potion_rain.js — üst seviye kod

[← potion_rain.js](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var K_KIND  = "prain_kind";
var K_POT   = "prain_potion";
var K_MODE  = "prain_mode";    // 0 baktigim nokta, 1 etrafim
var K_SHAPE = "prain_shape";   // 0 daire, 1 kare
var K_TIMED = "prain_timed";   // 0 adet, 1 sure
var K_SPIN  = "prain_spin";    // 1 donsun (varsayilan)
var K_IPOT  = "prain_ipot";    // 1 gorsel turlerde carpinca iksir de
var K_PAGE  = "prain_page";
var K_SKIN  = "prain_skin";
var K_MORPH = "prain_morph";
var K_NUM   = "prain_n_";      // + LIMITS anahtari

// mappet.set anahtarlari (bellekte)
var G_BUSY  = "prain_busy_";   // + isim -> bu zamana kadar yeni yagmur yok (ms)
var G_STOP  = "prain_stop_";   // + isim -> 1: aktif yagmuru kes
var G_CLICK = "prain_click_";

// 1.12 iksir turleri. harmful: "Etrafim" modunda oyuncunun cevresi bos kalir
var POTIONS = [
    { id: "minecraft:strong_harming",       name: "Harming II",      col: "§4", harmful: true },
    { id: "minecraft:strong_healing",       name: "Healing II",      col: "§c", harmful: false },
    { id: "minecraft:strong_poison",        name: "Poison II",       col: "§2", harmful: true },
    { id: "minecraft:strong_regeneration",  name: "Regeneration II", col: "§d", harmful: false },
    { id: "minecraft:long_slowness",        name: "Slowness",        col: "§8", harmful: true },
    { id: "minecraft:long_weakness",        name: "Weakness",        col: "§7", harmful: true },
    { id: "minecraft:strong_swiftness",     name: "Swiftness II",    col: "§b", harmful: false },
    { id: "minecraft:strong_strength",      name: "Strength II",     col: "§6", harmful: false },
    { id: "minecraft:long_invisibility",    name: "Invisibility",    col: "§f", harmful: false },
```
