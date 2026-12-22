# asdasdasdad.js — üst seviye kod

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   KÂBUS PANELİ  -  Korku Yönetimi  (Mappet Script)  v1.3
//   v1.3: "Ekran" kategorisi eklendi (korkunç yüzler, gözler, kan).
//         Entity 303 efektleri eklendi.
//         Silüetler artık ArmorStand değil, partikül tabanlı.
// =====================================================================
var SAHIPLER = ["oyuncuadi"];
var AYAR = {
    korumali: [],
    tickGecikme: 5,
    onayMs: 8000,
    sonKayit: 30
};
var YOG_AD = ["", "Hafif", "Orta", "Şiddetli"];
var W = 470, H = 272;
var C_MOR = 0xb057ff, C_CYAN = 0x4fd1c5, C_ARKA = 0x0a0814, C_KART = 0x15112a, C_CIZGI = 0x2d2650;
var C_YAZI = 0xe9e6f5, C_SOLUK = 0x8d86ad, C_YESIL = 0x3fae6a, C_KIRMIZI = 0xd9534f, C_TURUNCU = 0xe08a3c;
var C_DUGME = 0x2a2250, C_ALTIN = 0xe8b84a, C_KAN = 0x8a1c1c;
// ---------------------------------------------------------------------
//  SÜREN DÖNGÜLER
// ---------------------------------------------------------------------
var FISILTI_SESLERI = [
    ["ambient.cave", 0.8, 1.0], ["entity.ghast.warn", 0.4, 0.5], ["entity.wither.ambient", 0.3, 0.6],
    ["entity.endermen.stare", 0.5, 0.7], ["entity.zombie.ambient", 0.6, 0.5], ["entity.skeleton.ambient", 0.6, 0.6]
];
// ---------------------------------------------------------------------
//  KORKU KATALOĞU (v1.3)
// ---------------------------------------------------------------------
var KATEGORILER = [
    ["ses", "Sesler"], ["gor", "Görüntü"], ["ekr", "Ekran"], ["psi", "Psikolojik"], ["bed", "Beden"], ["pak", "Kâbus Paketi"]
];
```
