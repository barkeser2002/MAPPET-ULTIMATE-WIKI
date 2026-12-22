# EzoicMask.js

[← Master](../../wiki.md) · Ham kod: [EzoicMask.js](../../raw/SUNUCU-SKR%C4%B0PTLER/EzoicMask.js)

Başındaki eşyanın adı `ezoicmask` olan oyuncuları, kodda yazılı tek bir oyuncunun ekranından siler; öteki herkes onları görür. Yarım saniyede bir bakar, maskeyi çıkaranı o ekrana geri getirir.

**Çalıştırma:** `/mp script exec @p EzoicMask` ile başlar, [UnEzoicMask](../UnEzoicMask/index.md) ile kapanır. Normal Minecraft paketleri gönderir, istemciye ek mod gerekmez.

**Ayarlar:**

- `LOOP_INTERVAL` = 10: denetim aralığı (tick)
- `maskliMi` içindeki `ezoicmask`: aranan ad; büyük küçük harf fark eder

**Dikkat:**

- Yöntem ararken yedek yol olarak yansımaya (`getClass`) düşüyor; o yol kapalı, bkz. [güvenlik](../../guvenlik/index-3.md).
- Kapatma scriptinde başka bir oyuncu adı yazılı; iki dosyadaki adı aynı yap.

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
