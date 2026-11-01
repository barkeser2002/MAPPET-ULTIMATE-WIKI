# test.js — üst seviye kod

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
var LOOP_DELAY = 20;

var SKY_URL = "https://mutluresim.com/images/2026/05/26/Xcq93E.png";
var FOG_CHANNEL = "skychanger_net";

var FOG_R = 0;
var FOG_G = 0;
var FOG_B = 0;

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
