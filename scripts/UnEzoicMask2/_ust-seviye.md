# UnEzoicMask2.js — üst seviye kod

[← UnEzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
// UnEzoicMask2.js
var STATE_KEY = "ezoicmask2_state";

var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.server.SPacketSpawnPlayer");
var SPacketEntityMetadata = Java.type("net.minecraft.network.play.server.SPacketEntityMetadata");
var SPacketEntityEquipment = Java.type("net.minecraft.network.play.server.SPacketEntityEquipment");
var SPacketEntityVelocity = Java.type("net.minecraft.network.play.server.SPacketEntityVelocity");
var EntityEquipmentSlot = Java.type("net.minecraft.inventory.EntityEquipmentSlot");
```
