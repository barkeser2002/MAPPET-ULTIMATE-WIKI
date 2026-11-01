# bariskeser_skills.js — bkSky() (satır 2179)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function bkSky() {
    if (BK_SKY_TRIED) return BK_SKY;
    BK_SKY_TRIED = true;
    try {
        var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
        var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
        var chan = NetworkRegistry.INSTANCE.getChannel("skychanger_net", Side.SERVER);
        if (chan == null) { BK_SKY = null; return null; }
        BK_SKY = {
            reg: NetworkRegistry,
            out: Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler"),
            tgt: Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget"),
            proxy: Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket"),
            side: Side,
            buf: Java.type("net.minecraft.network.PacketBuffer"),
            unpooled: Java.type("io.netty.buffer.Unpooled"),
            cs: Java.type("java.nio.charset.StandardCharsets"),
            str: Java.type("java.lang.String")
        };
    } catch (e) { BK_SKY = null; }
    return BK_SKY;
}
```
