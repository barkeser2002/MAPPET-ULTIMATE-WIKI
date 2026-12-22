# MercanElArosSky.js

[← Master](../../wiki.md) · Ham kod: [MercanElArosSky.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanElArosSky.js)

Çalıştıran oyuncunun 50 blok çevresindekilerin gökyüzünü özel bir dokuyla değiştirir; alan oyuncuyla birlikte taşınır ve 2 saniyede bir yenilenir.

**Çalıştırma:** `/mp script exec @p MercanElArosSky` başlatır, `stop` herkesin gökyüzünü sıfırlar. Yenileme için `tick` fonksiyonunu `server_tick` tetikleyicisine bağla. Paket `skychanger_net` kanalından gider: kodun hata iletisine göre `athv1-hotfix` modu hem sunucuda hem istemcide yüklü olmalı.

**Ayarlar:**

- `RANGE` = 50: menzil (blok)
- `REFRESH_INTERVAL` = 40: yenileme aralığı (tick)
- `SKY_URL`: gökyüzü dokusunun adresi

**Dikkat:**

- `tick` bağlanmazsa doku yalnız başlangıçta bir kez gönderilir.
- Menzil dışındaki herkese boş gökyüzü yollar; başka scriptin verdiği gökyüzünü de siler.

Java.type: `net.minecraftforge.fml.common.network.NetworkRegistry`, `net.minecraftforge.fml.common.network.FMLOutboundHandler`, `net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget`, `net.minecraftforge.fml.common.network.internal.FMLProxyPacket`, `net.minecraftforge.fml.relauncher.Side`, `net.minecraft.network.PacketBuffer`, `io.netty.buffer.Unpooled`, `java.nio.charset.StandardCharsets`, `java.lang.String`

Mappet API: `set`, `get`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [getServerChannel()](getServerChannel.md)
- [sendBufferTo()](sendBufferTo.md)
- [sendSkyPacket()](sendSkyPacket.md)
- [forEachPlayer()](forEachPlayer.md)
- [isInRange()](isInRange.md)
- [applyAreaSky()](applyAreaSky.md)
- [resetAllSky()](resetAllSky.md)
- [saveState()](saveState.md)
- [main()](main.md)
- [tick()](tick.md)
- [stop()](stop.md)
