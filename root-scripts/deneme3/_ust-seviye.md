# deneme3.js — üst seviye kod

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HEDEFI KOPYALA - Mappet Scripti
//  Baktigin canli varligi (en fazla 20 blok) bulur ve ozelliklerini sana kopyalar:
//    - Can / maksimum can
//    - Hiz, kuvvet vb. nitelikler (attribute) + aktif iksir efektleri
//    - Oyuncuysa: yuruyus/ucus hizi, aclik, doygunluk, XP
//    - 9 hotbar slotu (ayni slotlara) + zirh + sol el
// =====================================================================
var RANGE = 20;
// Neyin kopyalanacagini buradan ac/kapat
var COPY = {
    health:  true,
    attrs:   true,
    effects: true,
    player:  true,   // hiz, aclik, XP (sadece hedef oyuncuysa)
    hotbar:  true,
    armor:   true,
    offhand: true
};
// Kopyalanacak nitelikler (Minecraft 1.12 attribute isimleri)
var ATTRIBUTES = [
    "generic.movementSpeed",
    "generic.attackDamage",
    "generic.attackSpeed",
    "generic.armor",
    "generic.armorToughness",
    "generic.knockbackResistance",
    "generic.luck"
];
var S = "\u00a7";
```
