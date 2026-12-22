# test.js

[← Master](../../wiki.md) · Ham kod: [test.js](../../raw/SUNUCU-SKR%C4%B0PTLER/test.js)

Hedef oyuncuyu siyah sise sokar, gökyüzünü özel bir dokuyla değiştirir ve körlük verir. Sis ve körlük saniyede bir yenilenir; gökyüzü bir kez gönderilir.

**Çalıştırma:** `/mp script exec <oyuncu> test` ile başlar, [untest](../untest/index.md) ile biter. Paketler `skychanger_net` kanalından gider: bu kanalı açan mod sunucuda da istemcide de gerekir.

**Ayarlar:**

- `LOOP_DELAY` = 20: yenileme (tick)
- `FOG_R`, `FOG_G`, `FOG_B` = 0: sis rengi, 0 ile 1 arası
- `SKY_URL`: gökyüzü dokusunun adresi

**Dikkat:**

- Kanal yoksa denetlemeden devam eder ve hata verir.
- Oyuncu çıkarsa döngü biter ve dönünce kendiliğinden başlamaz; 999999 tick'lik körlük ise üzerinde kalabilir.
- İki kez çalıştırılırsa iki döngü birden döner.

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
