# EnventerCalByPolat.js — üst seviye kod

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ==========================================
// Envanter Çalma Scripti (v1)
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// KURULUM: Bu scripti bir item'e / tuşa / komuta bağlayın, fonksiyon adı "main".
// (UI içindeki tıklamaları "handler" fonksiyonu işler - aynı dosyada, ekstra
// bir şey bağlamanız gerekmez.)
//
// KULLANIM:
// 1) Bir oyuncuya bakın (en fazla 20 blok) ve scripti çalıştırın.
// 2) Hedefin envanteri açılır: ana envanter, hotbar, zırh ve off-hand.
// 3) Bir item'e tıklayın (altta "Seçili" yazısı güncellenir), sonra "Çal!"
//    butonuna basın - item hedefin envanterinden alınıp size verilir.
//
// Kullanılan her API çağrısı Mappet dokümanındaki imzalarla doğrulandı:
// rayTrace/isEntity/getEntity, getInventory/size/getStack/removeStack,
// createUI(c, "handler"), item(stack), click(), button(), graphics(),
// getUIContext().getLast()/get(id)/isClosed(), openUI, giveItem(stack, sound, drop).
var MAKS_MESAFE = 20;   // bakılan oyuncuya en fazla kaç blok
var SLOT_BOYUT  = 24;
var SLOT_ARALIK = 26;
var IZGARA_X    = -117; // 9 sütun * 26 = 234 piksel, ortalamak için
var IZGARA_Y    = -110;
```
