# Hector_Tudors.js — üst seviye kod

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 12/22 · [önceki](_ust-seviye-11.md) · [sonraki](_ust-seviye-13.md)

```javascript
    { k:"c_freeze", s:"Buz Hapsi",  f:"BUZ HAPSİ",     col:"§b", bg:0x10303a, d:"Yakındakileri yerinde dondurur.",   cd:12000, eng:"cc",     cfg:{type:"freeze",radius:8,dur:70,tick:3,potions:["slowness","mining_fatigue"],p1:"endRod",snd:"minecraft:block.glass.break"} },
    { k:"c_float",  s:"Asılı Kal",  f:"YERÇEKİMSİZLİK",col:"§9", bg:0x101a3a, d:"Düşmanları havada asar.",            cd:12000, eng:"cc",     cfg:{type:"float",radius:8,dur:60,tick:3,p1:"endRod",snd:"minecraft:block.portal.trigger"} },
    { k:"c_launch", s:"Fırlat",     f:"YUKARI FIRLAT", col:"§e", bg:0x3a3410, d:"Düşmanları yukarı fırlatır.",       cd:7000,  eng:"cc",     cfg:{type:"launch",radius:7,power:1.4,dmg:8,snd:"minecraft:entity.generic.explode"} },
    { k:"c_slam",   s:"Yere Çak",   f:"YERE ÇAKMA",    col:"§9", bg:0x101a3a, d:"Düşmanları yere çakar.",            cd:8000,  eng:"cc",     cfg:{type:"slam",radius:8,dmg:16,snd:"minecraft:entity.generic.explode"} },
    { k:"c_palsy",  s:"Felç",       f:"FELÇ",          col:"§2", bg:0x143a14, d:"Düşmanları felç eder.",             cd:11000, eng:"cc",     cfg:{type:"freeze",radius:7,dur:60,tick:2,potions:["slowness","weakness","nausea"],p1:"witchMagic",snd:"minecraft:entity.elder_guardian.curse"} },

    { k:"u_swift",  s:"Çeviklik",   f:"ÇEVİKLİK",      col:"§e", bg:0x3a3410, d:"Hız ve zıplama verir.",             cd:12000, eng:"buff",   cfg:{potions:[{n:"speed",amp:2,dur:240},{n:"jump_boost",amp:2,dur:240}],p1:"crit",snd:"minecraft:entity.bat.takeoff",msg:"§eHızlandın!"} },
```
