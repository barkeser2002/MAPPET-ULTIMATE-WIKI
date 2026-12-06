# codemankasilma.js — üst seviye kod

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  KADIM CEVHER OCAGI v2 - 5 DAKIKALIK KAYNAK DAGITIMI (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (menuyu acar), kaynakHandler (UI)
// ---------------------------------------------------------------------
//  v1'e gore:
//   - Panel 400x232: 1280x720 / 1080p "Auto" GUI olcegi (480x270) ve
//     telefon 20:9 ekranlara tam sigiyor (eski 560x320 kenarlardan tasiyordu).
//   - Gercek butonlar (dokunmatik + hover), kapat ikonu.
//   - Tiklamada menu bastan acilmiyor; sadece degisen katman guncelleniyor.
//   - Bekleme suresi menu acikken saniye saniye kendiliginden geri sayiyor.
//   - Durum yazisi artik oyuncu state'ine yazilmiyor (her tiklamada
//     state_changed tetiklenmesin diye bellekte tutuluyor).
//   - Itemler p.giveItem ile veriliyor: zirh/sol el slotlarina item
//     dusmesi hatasi giderildi, envanter doluysa yere birakiliyor.
// =====================================================================
 
var KAYNAK_CFG = {
    menuAdi: "KADIM CEVHER OCAGI",
    altBaslik: "BOSLUK EVRENI - 5 DAKIKALIK KAYNAK",
    beklemeSaniye: 300,
    stateAnahtar: "ko_son_kaynak_zaman", // gercek zaman (sn) - eski surumle ayni
    paketler: [
        { etiket: "ODUN",  id: "minecraft:log",        adet: 10, meta: 0, renk: 0xffe09f5a },
        { etiket: "TAS",   id: "minecraft:stone",      adet: 10, meta: 0, renk: 0xffcbd5e1 },
        { etiket: "KOMUR", id: "minecraft:coal",       adet: 10, meta: 0, renk: 0xffff6b6b },
        { etiket: "DEMIR", id: "minecraft:iron_ingot", adet: 10, meta: 0, renk: 0xfff8fafc },
        { etiket: "ELMAS", id: "minecraft:diamond",    adet: 10, meta: 0, renk: 0xff48cae4 }
    ]
};
 
var TEMA = {
```
