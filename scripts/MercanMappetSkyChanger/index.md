# MercanMappetSkyChanger.js

[← Master](../../wiki.md) · Ham kod: [MercanMappetSkyChanger.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanMappetSkyChanger.js)

Sis rengini ve gökyüzü dokusunu ayarlayan menü açar. Seçilen menzildeki oyunculara ya da herkese tek seferlik uygular; sıfırlama düğmeleri bütün sunucuyu eski hâline döndürür.

**Çalıştırma:** `/mp script exec @p MercanMappetSkyChanger`; düğmeleri `handler` işler. Paketler `skychanger_net` kanalından gider: `athv1-hotfix` modu hem sunucuda hem istemcide yüklü olmalı. Sunucuda kanal yoksa menü açılmaz.

**Ayarlar:**

- Sis rengi: 0 ile 255 arası, başlangıç 100, 140, 220
- Menzil kutuları: blok sayısı; `-1`, `all` ya da `herkes` bütün oyuncular
- Doku adresi: en çok 512 karakter

**Dikkat:**

- Kendini yenilemez; sonradan giren oyuncuya gitmez.
- Menzil verince dışarıda kalanların sisi ya da gökyüzü sıfırlanır.

Java.type: `net.minecraftforge.fml.common.network.NetworkRegistry`, `net.minecraftforge.fml.common.network.FMLOutboundHandler`, `net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget`, `net.minecraftforge.fml.common.network.internal.FMLProxyPacket`, `net.minecraftforge.fml.relauncher.Side`, `net.minecraft.network.PacketBuffer`, `io.netty.buffer.Unpooled`, `java.nio.charset.StandardCharsets`, `java.lang.String`

Mappet API: `createUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [clamp()](clamp.md)
- [parseRange()](parseRange.md)
- [getDataInt()](getDataInt.md)
- [getDataString()](getDataString.md)
- [requirePlayer()](requirePlayer.md)
- [place()](place.md)
- [getServerChannel()](getServerChannel.md)
- [sendBufferTo()](sendBufferTo.md)
- [sendFogPacket()](sendFogPacket.md)
- [sendSkyPacket()](sendSkyPacket.md)
- [isInRange()](isInRange.md)
- [forEachPlayer()](forEachPlayer.md)
- [setFog()](setFog.md)
- [resetFog()](resetFog.md)
- [setSky()](setSky.md)
- [resetSky()](resetSky.md)

[sonraki → index-2](index-2.md)
