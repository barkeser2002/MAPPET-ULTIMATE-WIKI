# bariskeser_skills.js — üst seviye kod

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 14/23 · [önceki](_ust-seviye-13.md) · [sonraki](_ust-seviye-15.md)

```javascript
    { k:"d_blink",  s:"Sıçra",      f:"SIÇRAMA",       col:"§d", bg:0x2a103a, d:"Baktığın yere ışınlanır.",          cd:3000,  eng:"dash",   cfg:{type:"blink",range:30} },
    { k:"d_comet",  s:"Komet Dalış",f:"KOMET DALIŞI",  col:"§6", bg:0x3a2210, d:"Komet gibi öne dalar.",             cd:8000,  eng:"dash",   cfg:{type:"comet",dmg:18,dur:14,snd:"minecraft:entity.blaze.shoot"} },
    { k:"d_step",   s:"Gölge Adım", f:"GÖLGE ADIMI",   col:"§5", bg:0x2a1140, d:"Kısa menzil gölge ışınlanma.",      cd:3000,  eng:"dash",   cfg:{type:"blink",range:24} },

    { k:"s_swarm",  s:"Yüz Sürüsü", f:"YÜZ SÜRÜSÜ",    col:"§5", bg:0x2a1140, d:"12 küçük yüz düşmanı kovalar.",     cd:13000, eng:"summon", cfg:{count:12,dmg:8,life:40,snd:"minecraft:entity.bat.takeoff"} },
    { k:"s_clone",  s:"Klon Akını", f:"KLON AKINI",    col:"§5", bg:0x2a1140, d:"5 avatar klonu saldırır.",          cd:16000, eng:"summon", cfg:{count:5,dmg:14,life:45,useAvatar:true,snd:"minecraft:entity.evocation_illager.prepare_summon"} },
    { k:"s_guard",  s:"Avatar Bekçi",f:"AVATAR BEKÇİ", col:"§b", bg:0x10243a, d:"6 avatar bekçi düşmanı avlar.",     cd:16000, eng:"summon", cfg:{count:6,dmg:10,life:50,useAvatar:true,snd:"minecraft:block.beacon.activate"} },

    { k:"t_mine",   s:"Yüz Mayını", f:"YÜZ MAYINI",    col:"§c", bg:0x3a1414, d:"Yaklaşınca patlayan mayın.",        cd:9000,  eng:"trap",   cfg:{count:1,dmg:22,boomR:4,trigR:2.5,snd:"minecraft:block.note.bass"} },
```
