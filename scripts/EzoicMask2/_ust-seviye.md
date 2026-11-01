# EzoicMask2.js — üst seviye kod

[← EzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
// EzoicMask2.js
var STATE_KEY = "ezoicmask2_state";
var LOOP_INTERVAL = 10;

var SPacketDestroyEntities = Java.type("net.minecraft.network.play.server.SPacketDestroyEntities");
var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.server.SPacketSpawnPlayer");
var SPacketEntityMetadata = Java.type("net.minecraft.network.play.server.SPacketEntityMetadata");
var SPacketEntityEquipment = Java.type("net.minecraft.network.play.server.SPacketEntityEquipment");
var SPacketEntityVelocity = Java.type("net.minecraft.network.play.server.SPacketEntityVelocity");
var EntityEquipmentSlot = Java.type("net.minecraft.inventory.EntityEquipmentSlot");
```
