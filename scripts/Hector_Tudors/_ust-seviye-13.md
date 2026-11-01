# Hector_Tudors.js — üst seviye kod

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 13/22 · [önceki](_ust-seviye-12.md) · [sonraki](_ust-seviye-14.md)

```javascript
    { k:"u_power",  s:"Güç",        f:"GÜÇ",           col:"§4", bg:0x3a1018, d:"Saldırı gücü + dayanıklılık.",      cd:14000, eng:"buff",   cfg:{potions:[{n:"strength",amp:2,dur:240},{n:"resistance",amp:1,dur:240}],p1:"flame",snd:"minecraft:entity.wither.ambient",msg:"§cGüçlendin!"} },
    { k:"u_heal",   s:"Tam Şifa",   f:"TAM ŞİFA",      col:"§a", bg:0x103a14, d:"Canı full + yenilenme + emilim.",   cd:12000, eng:"buff",   cfg:{healFull:true,potions:[{n:"regeneration",amp:1,dur:120},{n:"absorption",amp:1,dur:300}],p1:"heart",snd:"minecraft:entity.player.levelup",msg:"§aİyileştin!"} },
    { k:"u_armor",  s:"Zırh",       f:"ZIRH",          col:"§7", bg:0x24242a, d:"Dayanıklılık + ateş direnci.",      cd:14000, eng:"buff",   cfg:{potions:[{n:"resistance",amp:2,dur:240},{n:"fire_resistance",amp:0,dur:400}],p1:"endRod",snd:"minecraft:block.beacon.activate",msg:"§7Zırhlandın!"} },
    { k:"u_berserk",s:"Berserk",    f:"BERSERK",       col:"§4", bg:0x3a1018, d:"Güç + hız + hızlı kazma patlaması.",cd:20000, eng:"buff",   cfg:{potions:[{n:"strength",amp:3,dur:200},{n:"speed",amp:2,dur:200},{n:"haste",amp:2,dur:200}],p1:"flame",snd:"minecraft:entity.wither.spawn",msg:"§4BERSERK!"} },

    { k:"d_blink",  s:"Sıçra",      f:"SIÇRAMA",       col:"§d", bg:0x2a103a, d:"Baktığın yere ışınlanır.",          cd:3000,  eng:"dash",   cfg:{type:"blink",range:30} },
    { k:"d_comet",  s:"Komet Dalış",f:"KOMET DALIŞI",  col:"§6", bg:0x3a2210, d:"Komet gibi öne dalar.",             cd:8000,  eng:"dash",   cfg:{type:"comet",dmg:18,dur:14,snd:"minecraft:entity.blaze.shoot"} },
```
