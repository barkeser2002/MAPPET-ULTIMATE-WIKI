# Kopya kâğıdı: Blok ve eşya adları (1.12.2)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](blok-ve-esya-adlari-3.md)

## Verisi NBT'de duranlar

Tür burada metada değil eşyanın NBT'sindedir. `createItemNBT` ile üret:

| İstenen | NBT |
| --- | --- |
| Can iksiri II | `{id:"minecraft:potion",Count:1b,tag:{Potion:"minecraft:strong_healing"}}` |
| Fırlatılan zehir | `{id:"minecraft:splash_potion",Count:1b,tag:{Potion:"minecraft:poison"}}` |
| Zombi yumurtası | `{id:"minecraft:spawn_egg",Count:1b,tag:{EntityTag:{id:"minecraft:zombie"}}}` |
| Keskinlik V kitabı | `{id:"minecraft:enchanted_book",Count:1b,tag:{StoredEnchantments:[{id:16s,lvl:5s}]}}` |
| Oyuncu kafası | `{id:"minecraft:skull",Count:1b,Damage:3s,tag:{SkullOwner:"Ad"}}` |

İksir türleri: `healing`, `harming`, `regeneration`, `swiftness`, `slowness`, `strength`, `weakness`, `poison`, `leaping`, `night_vision`, `invisibility`, `fire_resistance`, `water_breathing`. Uzun süreli hali `long_`, ikinci seviyesi `strong_` önekiyle; ikisi her türde yoktur. Etki adları ayrıdır: [efekt adları](efekt-adlari-2.md).
