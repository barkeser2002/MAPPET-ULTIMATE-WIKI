# Grim.js — üst seviye kod

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kisisel Skin Ayar - Mappet 1.12.2 / Nashorn
// Chat trigger: message event -> this script -> main
// Kullanici: sadece grimdlxs
//
// Chat:
//   !ayar
//   !ayar <oyuncu> <skin_url>
//   !ayar reset <oyuncu>
//   !ayar temiz
//
// Sistem mantigi:
// - Hedefin mevcut morph NBT'si kopyalanir.
// - Blockbuster CustomMorph icindeki Multi-skin / Skin tag'i korunur, sadece Path URL'si degistirilir.
// - Metamorph PacketMorphPlayer sadece grimdlxs client'ina gonderilir.
// - Gercek entity gizlenmez; bodypart, pose, hareket ve morph render'i client tarafinda aynen korunur.

var OWNER = "grimdlxs";
var STATE_KEY = "personal_skin_overrides_v1";
var RUN_KEY = "personal_skin_overrides_run_v1";
var LOOP_INTERVAL = 4; // Morph degisimi normal paketle ustune yazarsa hizli geri bas.
var HIDE_REAL_ENTITY = false; // Eski fake/hide sistemi kapali. Sadece panic eski gizlemeyi temizler.

var SPacketDestroyEntities = Java.type("net.minecraft.network.play.server.SPacketDestroyEntities");
var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.server.SPacketSpawnPlayer");
var SPacketEntityMetadata = Java.type("net.minecraft.network.play.server.SPacketEntityMetadata");
var SPacketEntityEquipment = Java.type("net.minecraft.network.play.server.SPacketEntityEquipment");
var SPacketEntityVelocity = Java.type("net.minecraft.network.play.server.SPacketEntityVelocity");
var EntityEquipmentSlot = Java.type("net.minecraft.inventory.EntityEquipmentSlot");
var PacketMorphPlayer = Java.type("mchorse.metamorph.network.common.survival.PacketMorphPlayer");
var MetamorphDispatcher = Java.type("mchorse.metamorph.network.Dispatcher");
```
