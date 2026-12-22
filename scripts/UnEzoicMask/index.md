# UnEzoicMask.js

[← Master](../../wiki.md) · Ham kod: [UnEzoicMask.js](../../raw/SUNUCU-SKR%C4%B0PTLER/UnEzoicMask.js)

[EzoicMask](../EzoicMask/index.md) döngüsünü durdurur, kaydını siler ve gizlenen maskelileri kendi içinde yazılı oyuncunun ekranına geri getirmeye çalışır.

**Çalıştırma:** `/mp script exec @p UnEzoicMask`. Maske açık değilse "Zaten KAPALI" yazar. İstemciye ek mod gerekmez.

**Dikkat:**

- Buradaki oyuncu adı `EzoicMask.js` içindekiyle aynı değil. Bu hâliyle döngü durur ama maskenin asıl izleyicisine geri getirme paketi gitmez.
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
