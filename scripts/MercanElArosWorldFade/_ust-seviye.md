# MercanElArosWorldFade.js — üst seviye kod

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
var DIAMETER = 100;
var RADIUS = DIAMETER / 2;
var LOOP_INTERVAL = 5;
var STATE_KEY = "grey_silence_zone_state";

var FOG_CHANNEL = "skychanger_net";
var FOG_R = 0.43;
var FOG_G = 0.43;
var FOG_B = 0.43;

var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
var FMLOutboundHandler = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler");
var OutboundTarget = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget");
var FMLProxyPacket = Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket");
var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
var PacketBuffer = Java.type("net.minecraft.network.PacketBuffer");
var Unpooled = Java.type("io.netty.buffer.Unpooled");
var SPacketDestroyEntities = Java.type("net.minecraft.network.play.server.SPacketDestroyEntities");
var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.server.SPacketSpawnPlayer");
var SPacketEntityMetadata = Java.type("net.minecraft.network.play.server.SPacketEntityMetadata");
var SPacketEntityEquipment = Java.type("net.minecraft.network.play.server.SPacketEntityEquipment");
var SPacketEntityVelocity = Java.type("net.minecraft.network.play.server.SPacketEntityVelocity");
var EntityEquipmentSlot = Java.type("net.minecraft.inventory.EntityEquipmentSlot");
```
