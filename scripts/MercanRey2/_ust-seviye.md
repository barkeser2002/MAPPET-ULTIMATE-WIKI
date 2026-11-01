# MercanRey2.js — üst seviye kod

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](_ust-seviye-2.md)

```javascript
var RANGE = 32;
var OBSERVE_TICKS = 40;
var INTERVAL = 5;
var STATE_KEY = "rey_ladron_informacion_state";
var KNOWLEDGE_KEY = "rey_knowledge_v2";
var OLD_KNOWLEDGE_KEY = "rey_knowledge_v1";

var LORE = [
    {
        id: "great_master",
        aliases: ["great master", "yuce usta", "herobrine"],
        className: "Great Master / Herobrine",
        group: "Divine Council",
        will: "mutlak",
        playerData: false,
        tags: ["absolute_will", "inventory_access", "mask", "fear_aura", "lightning", "hologram", "cannot_carry", "locked_items"],
        enemies: ["TFT", "Entity303", "Entity404", "Entity909", "Resistance Council"],
        access: ["Code-Man Sunucusu", "Konsey Kalesi"],
        weakness: "gun isiginda uzun sure kalirsa gucu duser; maske kurali ve siyah oda penceresi vardir",
        plan: "maskeyi ve konsey alanini hesapla; tasima denemesi bilinc kapanmadan bos"
    },
    {
        id: "entity303",
        aliases: ["entity303", "303"],
        className: "Entity303",
        group: "Zorunlu Denge",
        will: "mutlak",
        playerData: false,
        tags: ["absolute_will", "stare_damage", "npc_hack", "red_potion", "stone_clone", "cannot_carry", "locked_items"],
        enemies: ["Divine Council", "TFT", "Resistance Council"],
        access: ["Code-Man Sunucusu"],
        weakness: "kirmizi iksir kurallari ve 10 saniyelik gozluk tespiti penceresi",
        plan: "goz temasini kes, tasima yerine bilinc kapatma veya sureli pencere ara"
    },
    {
        id: "entity404",
        aliases: ["entity404", "404"],
        className: "Entity404",
        group: "Glitch otorite",
        will: "mutlak",
```
