# MercanElArosWorldFade.js

[← Master](../../wiki.md) · Ham kod: [MercanElArosWorldFade.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanElArosWorldFade.js)

Çalıştıranın çevresinde 50 blok yarıçaplı gri bölge kurar. İçeridekiler gri sis ve körlük görür, birbirini göremez, oyuncu sesleri kesilir. Bölge oyuncuyla taşınır.

**Çalıştırma:** `/mp script exec @p MercanElArosWorldFade` başlatır, `stop` kapatır, `restoreAll` herkesi yeniden görünür yapar. Sis `skychanger_net` kanalını açan modu ister; kanal yoksa körlük kalır. Gizleme normal Minecraft paketidir.

**Ayarlar:**

- `DIAMETER` = 100: çap (blok)
- `LOOP_INTERVAL` = 5: yenileme (tick)
- `FOG_R`, `FOG_G`, `FOG_B` = 0.43: sis rengi, 0 ile 1 arası

**Dikkat:**

- Sohbeti kesmez: `setChatBlocked` boş, yorumu bu işi ayrı Skript dosyalarına bırakıyor.
- Yedek yol olarak yansıma (`getClass`) kullanıyor; o yol kapalı, bkz. [güvenlik](../../guvenlik/index-3.md).

Java.type: `net.minecraftforge.fml.common.network.NetworkRegistry`, `net.minecraftforge.fml.common.network.FMLOutboundHandler`, `net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget`, `net.minecraftforge.fml.common.network.internal.FMLProxyPacket`, `net.minecraftforge.fml.relauncher.Side`, `net.minecraft.network.PacketBuffer`, `io.netty.buffer.Unpooled`, `net.minecraft.network.play.server.SPacketDestroyEntities`, `net.minecraft.network.play.server.SPacketSpawnPlayer`, `net.minecraft.network.play.server.SPacketEntityMetadata`, `net.minecraft.network.play.server.SPacketEntityEquipment`, `net.minecraft.network.play.server.SPacketEntityVelocity`, `net.minecraft.inventory.EntityEquipmentSlot`

Mappet API: `getPotion`, `get`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [callAny()](callAny.md)
- [fieldAny()](fieldAny.md)
- [getMinecraftPlayer()](getMinecraftPlayer.md)
- [getNumericEntityId()](getNumericEntityId.md)
- [sendPacket()](sendPacket.md)

[sonraki → index-2](index-2.md)
