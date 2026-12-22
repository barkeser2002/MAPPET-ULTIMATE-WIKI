# eldrixkorku.js — üst seviye kod

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 3/11 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var SK_TEK = 0, SK_DUVAR = 1, SK_ZEMIN = 2, SK_ODA = 3, SK_SUTUN = 4, SK_HALKA = 5;
var MT_SOHBET = 0, MT_FISILTI = 1, MT_GIRDI = 2, MT_CIKTI = 3, MT_OLUM = 4, MT_SISTEM = 5, MT_BASLIK = 6, MT_ACTIONBAR = 7, MT_UYARI = 8;
// ---------------------------------------------------
//  VERİ TABLOLARI
// ---------------------------------------------------
var YONLER = ["Ön", "Arka", "Sol", "Sağ", "Üst", "Alt", "Rastgele", "Bakış Yönü", "Halka"];
var HAREKETLER = ["Sabit", "Yaklaşan", "Uzaklaşan", "Dönen", "Titreyen", "Kovalayan", "Işınlanan", "Yok Ol"];
var SES_HAREKETLERI = ["Sabit", "Yaklaşan", "Uzaklaşan", "Dönen"];
var SEKILLER = ["Tek Blok", "Duvar", "Zemin", "Oda (Küp)", "Sütun", "Halka (Çit)"];
var TURLER = ["Sohbet", "Fısıltı", "Oyuna Girdi", "Oyundan Çıktı", "Ölüm Mesajı", "Sistem Mesajı", "Başlık", "Action Bar", "Kırmızı Uyarı"];
// [ad, morph NBT]  (@ ile başlayanlar özel davranır)
var MORFLAR = [
    ["Gölge İnsan", '{Name:"' + VARSAYILAN_MODEL + '"}'],
    ["Alex", '{Name:"blockbuster.alex"}'],
    ["Steve", '{Name:"blockbuster.steve"}'],
    ["Hedefin Klonu", "@hedef"],
    ["Oyuncu Klonu", "@oyuncu"],
    ["Özel Morph (NBT)", "@ozel"],
    ["Zombi", '{Name:"minecraft:zombie"}'],
    ["Zombi Köylü", '{Name:"minecraft:zombie_villager"}'],
    ["Husk", '{Name:"minecraft:husk"}'],
    ["İskelet", '{Name:"minecraft:skeleton"}'],
    ["Wither İskeleti", '{Name:"minecraft:wither_skeleton"}'],
    ["Creeper", '{Name:"minecraft:creeper"}'],
    ["Enderman", '{Name:"minecraft:enderman"}'],
    ["Örümcek", '{Name:"minecraft:spider"}'],
    ["Mağara Örümceği", '{Name:"minecraft:cave_spider"}'],
    ["Cadı", '{Name:"minecraft:witch"}'],
```
