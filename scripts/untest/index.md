# untest.js

[← Master](../../wiki.md) · Ham kod: [untest.js](../../raw/SUNUCU-SKR%C4%B0PTLER/untest.js)

[test](../test/index.md) ve [test2](../test2/index.md) etkisini hedef oyuncudan kaldırır: körlüğü siler, döngüyü durdurur, sisi kapatır, gökyüzünü sıfırlar.

**Çalıştırma:** `/mp script exec <oyuncu> untest`. `skychanger_net` kanalını açan mod sunucuda ve istemcide gerekir.

**Dikkat:**

- Kanal yoksa körlük ve döngü kapanır, ardından sis paketi hata verir.

Java.type: `net.minecraftforge.fml.common.network.NetworkRegistry`, `net.minecraftforge.fml.common.network.FMLOutboundHandler`, `net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget`, `net.minecraftforge.fml.common.network.internal.FMLProxyPacket`, `net.minecraftforge.fml.relauncher.Side`, `net.minecraft.network.PacketBuffer`, `io.netty.buffer.Unpooled`, `java.nio.charset.StandardCharsets`, `java.lang.String`

Mappet API: `getPotion`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [getMinecraftPlayer()](getMinecraftPlayer.md)
- [getChannel()](getChannel.md)
- [sendPacket()](sendPacket.md)
- [sendFog()](sendFog.md)
- [clearSky()](clearSky.md)
- [main()](main.md)
