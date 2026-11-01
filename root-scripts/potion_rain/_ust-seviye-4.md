# potion_rain.js — üst seviye kod

[← potion_rain.js](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    { id: "minecraft:long_fire_resistance", name: "Fire Resistance", col: "§e", harmful: false },
    { id: "minecraft:long_night_vision",    name: "Night Vision",    col: "§9", harmful: false },
    { id: "",                               name: "Karisik",         col: "§a", harmful: true }   // her sise rastgele
];

// Yere degince efekt (ses + parcacik); gorsel turler impact() icinde oynatir
var FX = {
    fizz:    { sound: "minecraft:block.fire.extinguish",   vol: 0.5, pitch: 1.5, part: "splash",        n: 10 },
    burp:    { sound: "minecraft:entity.player.burp",      vol: 0.7, pitch: 1.0, part: "heart",         n: 2 },
    anvil:   { sound: "minecraft:block.anvil.land",        vol: 0.4, pitch: 1.0, part: "crit",          n: 6 },
    hiss:    { sound: "minecraft:entity.creeper.primed",   vol: 0.6, pitch: 1.0, part: "smoke",         n: 8 },
    chicken: { sound: "minecraft:entity.chicken.hurt",     vol: 0.6, pitch: 1.0, part: "cloud",         n: 5 },
    cow:     { sound: "minecraft:entity.cow.hurt",         vol: 0.6, pitch: 1.0, part: "cloud",         n: 5 },
    flop:    { sound: "minecraft:entity.guardian.flop",    vol: 0.6, pitch: 1.2, part: "splash",        n: 6 },
    eat:     { sound: "minecraft:entity.generic.eat",      vol: 0.6, pitch: 1.0, part: "crit",          n: 3 },
    nope:    { sound: "minecraft:entity.villager.no",      vol: 0.6, pitch: 1.0, part: "angryVillager", n: 2 },
    skin:    { sound: "minecraft:entity.player.hurt",      vol: 0.5, pitch: 1.0, part: "crit",          n: 4 },
    none:    null
};

// Yagmur turleri (menudeki trol listesi)
//   vanilla : gercek entity (entity id)
```
