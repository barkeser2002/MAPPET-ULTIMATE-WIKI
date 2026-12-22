# ceo_rulet_tek.js — üst seviye kod

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
var FIS_NBT = '{id:"mappet:custom_item",Count:1b,tag:{display:{Lore:["§c§lKullanmak İçin Sağ Tıkla§r§r"],Name:"§e§lBarış Slot Fişi§r§r"},ScriptedItem:{OnUseTick:{Blocks:[]},FirstPersonTransform:{P:[0.0625f,-0.03125f,0.0f]},BreakBlock:{Blocks:[]},HitBlock:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},PickedUp:0b,StartedHolding:{Blocks:[]},DisplayMorph:{Thickness:1b,Pose:{P:[0.0f,0.78125f,0.03125f],S:[0.25f,0.25f,0.25f]},Texture:"https://ornek.com/slot-chip2.png",Name:"blockbuster.image",ForcedSettings:0b},InteractWithAir:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},UseInventoryMorph:1b,InteractWithBlock:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},Toss:{Blocks:[]},ShieldReflect:{Blocks:[]},InventoryMorph:{Pose:{P:[0.0f,0.46875f,0.0f]},Shadow:0b,Texture:"https://ornek.com/slot-chip2.png",Name:"blockbuster.image",ForcedSettings:0b},Pickup:{Blocks:[]},InteractWithEntity:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},AttackEntity:{Blocks:[]},OnHolderTick:{Blocks:[]},StoppedHolding:{Blocks:[]},UseStart:{Blocks:[]},UseStop:{Blocks:[]},ItemTransform:{P:[0.0625f,0.0f,-0.5625f],R:[63.0f,-38.0f,-46.0f]},FinishedUsing:{Blocks:[]},FirstPickup:{Blocks:[]},ShieldBlock:{Blocks:[]},PlaceBlock:{Blocks:[]}}},Damage:0s}';
// Persistent records are fail-closed. Registry binds every ID to one machine.
var MACHINES = ['slot','rulet','zar','yazi','plinko','at','balik','kasa','cark','roket'];
```
