# UnEzoicMask2.js

[← Master](../../wiki.md) · Ham kod: [UnEzoicMask2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/UnEzoicMask2.js)

[EzoicMask2](../EzoicMask2/index.md) döngüsünü durdurur ve gizlenen maskelileri izleyicinin ekranına geri getirir. [UnEzoicMask](../UnEzoicMask/index.md) ile farkı kayıt anahtarı ve oyuncu adıdır; buradaki ad `EzoicMask2.js` ile aynıdır.

**Çalıştırma:** `/mp script exec @p UnEzoicMask2`. Maske açık değilse "Zaten KAPALI" yazar. İstemciye ek mod gerekmez.

**Dikkat:**

- Yedek yol olarak yansıma (`getClass`) kullanıyor; o yol kapalı, bkz. [güvenlik](../../guvenlik/index-3.md).

Java.type: `net.minecraft.network.play.server.SPacketSpawnPlayer`, `net.minecraft.network.play.server.SPacketEntityMetadata`, `net.minecraft.network.play.server.SPacketEntityEquipment`, `net.minecraft.network.play.server.SPacketEntityVelocity`, `net.minecraft.inventory.EntityEquipmentSlot`

Mappet API: `get`, `send`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [callAny()](callAny.md)
- [fieldAny()](fieldAny.md)
- [getMcPlayer()](getMcPlayer.md)
- [getEntityId()](getEntityId.md)
- [sendPacket()](sendPacket.md)
- [restoreTarget()](restoreTarget.md)
- [main()](main.md)
