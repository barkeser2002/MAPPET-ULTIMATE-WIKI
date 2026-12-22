# EzoicMask2.js

[← Master](../../wiki.md) · Ham kod: [EzoicMask2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/EzoicMask2.js)

[EzoicMask](../EzoicMask/index.md) kodunun aynısı; üç fark var: aranan maske adı `GrandMask`, maskelileri görmeyen oyuncu başka, kayıt anahtarı `ezoicmask2_state`. Anahtar ayrı olduğu için ikisi aynı anda çalışabilir.

**Çalıştırma:** `/mp script exec @p EzoicMask2` ile başlar, [UnEzoicMask2](../UnEzoicMask2/index.md) ile kapanır. Normal Minecraft paketleri gönderir, istemciye ek mod gerekmez.

**Ayarlar:**

- `LOOP_INTERVAL` = 10: denetim aralığı (tick)
- `maskliMi` içindeki `GrandMask`: aranan ad; büyük küçük harf fark eder

**Dikkat:**

- Yedek yol olarak yansıma (`getClass`) kullanıyor; o yol kapalı, bkz. [güvenlik](../../guvenlik/index-3.md).

Java.type: `net.minecraft.network.play.server.SPacketDestroyEntities`, `net.minecraft.network.play.server.SPacketSpawnPlayer`, `net.minecraft.network.play.server.SPacketEntityMetadata`, `net.minecraft.network.play.server.SPacketEntityEquipment`, `net.minecraft.network.play.server.SPacketEntityVelocity`, `net.minecraft.inventory.EntityEquipmentSlot`

Mappet API: `get`, `set`, `send`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [callAny()](callAny.md)
- [fieldAny()](fieldAny.md)
- [getMcPlayer()](getMcPlayer.md)
- [getEntityId()](getEntityId.md)
- [sendPacket()](sendPacket.md)
- [getWorldServer()](getWorldServer.md)
- [hideTarget()](hideTarget.md)
- [restoreTarget()](restoreTarget.md)
- [maskliMi()](maskliMi.md)
- [loop()](loop.md)
- [main()](main.md)
