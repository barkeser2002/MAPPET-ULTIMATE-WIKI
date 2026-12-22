# Grim.js

[← Master](../../wiki.md) · Ham kod: [Grim.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Grim.js)

Bir oyuncunun skinini yalnız kodda yazılı tek bir oyuncunun ekranında değiştirir; başkaları fark görmez. Hedefin morph'u kopyalanır, yalnız skin adresi değişir, bu kopya 5 tick'te bir gönderilir.

**Çalıştırma:** Sohbet tetikleyicisine bağla: `!ayar` menü, `!ayar <oyuncu> <adres>`, `!ayar reset <oyuncu>`, `!ayar temiz`, `!ayar panic`. Elle: `/mp script exec @p Grim`. Paket Metamorph'undur; izleyicide Metamorph ve Blockbuster gerekir.

**Ayarlar:**

- `OWNER`: kullanabilen tek oyuncu
- `LOOP_INTERVAL` = 4: gönderme aralığı (tick)

**Dikkat:**

- Hedefte etkin morph yoksa işlem iptal edilir.
- Yedek yol olarak yansıma (`getClass`) kullanıyor; o yol kapalı, bkz. [güvenlik](../../guvenlik/index-3.md).

Java.type: `net.minecraft.network.play.server.SPacketDestroyEntities`, `net.minecraft.network.play.server.SPacketSpawnPlayer`, `net.minecraft.network.play.server.SPacketEntityMetadata`, `net.minecraft.network.play.server.SPacketEntityEquipment`, `net.minecraft.network.play.server.SPacketEntityVelocity`, `net.minecraft.inventory.EntityEquipmentSlot`, `mchorse.metamorph.network.common.survival.PacketMorphPlayer`, `mchorse.metamorph.network.Dispatcher`

Mappet API: `get`, `set`, `createUI`, `playSound`, `toNBT`, `createMorph`, `createCompound`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [defaultState()](defaultState.md)
- [loadState()](loadState.md)
- [saveState()](saveState.md)
- [main()](main.md)
- [handleChat()](handleChat.md)
- [openMenu()](openMenu.md) (2 parça)
- [drawActiveList()](drawActiveList.md)
- [handler()](handler.md)
- [applyOverride()](applyOverride.md)
- [resetOverride()](resetOverride.md)
- [clearAll()](clearAll.md)
- [panic()](panic.md)
- [startLoop()](startLoop.md)
- [skinLoop()](skinLoop.md)
- [buildSkinMorph()](buildSkinMorph.md)

[sonraki → index-2](index-2.md)
