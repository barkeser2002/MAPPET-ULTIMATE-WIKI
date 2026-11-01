# MercanElArosSky.js — üst seviye kod

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
var CHANNEL_NAME = "skychanger_net";
var SKY_URL = "https://mutluresim.com/images/2026/05/23/XcF7GS.png";
var RANGE = 50;
var REFRESH_INTERVAL = 40;
var STATE_KEY = "skychanger_auto_50_state";

var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
var FMLOutboundHandler = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler");
var OutboundTarget = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget");
var FMLProxyPacket = Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket");
var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
var PacketBuffer = Java.type("net.minecraft.network.PacketBuffer");
var Unpooled = Java.type("io.netty.buffer.Unpooled");
var StandardCharsets = Java.type("java.nio.charset.StandardCharsets");
var StringClass = Java.type("java.lang.String");
```
