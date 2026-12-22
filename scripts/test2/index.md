# test2.js

[← Master](../../wiki.md) · Ham kod: [test2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/test2.js)

[test](../test/index.md) ile aynı kod; yalnız gökyüzü dokusu ve sis rengi farklı. Hedef oyuncuya renkli sis, özel gökyüzü ve körlük verir.

**Çalıştırma:** `/mp script exec <oyuncu> test2` ile başlar. Kayıt anahtarı `test.js` ile ortak olduğu için [untest](../untest/index.md) de [untest2](../untest2/index.md) de durdurur. `skychanger_net` kanalını açan mod sunucuda ve istemcide gerekir.

**Ayarlar:**

- `FOG_R`, `FOG_G`, `FOG_B` = 15, 11, 1: sis rengi
- `SKY_URL`: gökyüzü dokusunun adresi
- `LOOP_DELAY` = 20: yenileme (tick)

**Dikkat:**

- Renk 0 ile 1 arası beklenen alana 15, 11, 1 olarak yazılıyor. [Menülü sürüm](../MercanMappetSkyChanger/index.md) değeri 255'e bölüp gönderiyor; burada bölme yok.

Java.type: `net.minecraftforge.fml.common.network.NetworkRegistry`, `net.minecraftforge.fml.common.network.FMLOutboundHandler`, `net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget`, `net.minecraftforge.fml.common.network.internal.FMLProxyPacket`, `net.minecraftforge.fml.relauncher.Side`, `net.minecraft.network.PacketBuffer`, `io.netty.buffer.Unpooled`, `java.nio.charset.StandardCharsets`, `java.lang.String`

Mappet API: `getPotion`, `get`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [getMinecraftPlayer()](getMinecraftPlayer.md)
- [getChannel()](getChannel.md)
- [sendPacket()](sendPacket.md)
- [sendFog()](sendFog.md)
- [sendSky()](sendSky.md)
- [applyBlindness()](applyBlindness.md)
- [loop()](loop.md)
- [main()](main.md)
