# Kopya kâğıdı: Varlık adları (1.12.2)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](varlik-adlari.md) · [sonraki](varlik-adlari-3.md)

## Kimlik listesi

| Tür | Adlar |
| --- | --- |
| Düşman | `zombie`, `husk`, `zombie_villager`, `skeleton`, `stray`, `wither_skeleton`, `creeper`, `spider`, `cave_spider`, `enderman`, `endermite`, `silverfish`, `witch`, `slime`, `magma_cube`, `blaze`, `ghast`, `guardian`, `elder_guardian`, `shulker`, `vex`, `giant` |
| Büyük düşman | `wither`, `ender_dragon` |
| Dost | `cow`, `mooshroom`, `pig`, `sheep`, `chicken`, `rabbit`, `horse`, `donkey`, `mule`, `skeleton_horse`, `zombie_horse`, `llama`, `wolf`, `ocelot`, `parrot`, `polar_bear`, `bat`, `squid`, `villager` |
| Atılan | `arrow`, `spectral_arrow`, `snowball`, `egg`, `ender_pearl`, `potion`, `fireball`, `small_fireball`, `dragon_fireball`, `wither_skull`, `shulker_bullet`, `llama_spit` |
| Eşya ve süs | `item`, `armor_stand`, `item_frame`, `painting`, `tnt`, `falling_block`, `area_effect_cloud`, `boat`, `minecart`, `chest_minecart` |

1.12.2'de olmayanlar: `cat`, `fox`, `bee`, `panda`, `phantom`, `drowned`, `pillager`, `ravager`, `piglin`, `warden`, balıklar.

## NBT ile çağırma

```javascript
function muhafizZombi(c, x, y, z)
{
    var nbt = mappet.createCompound('{CustomName:"§cBekçi",CustomNameVisible:1b,PersistenceRequired:1b,'
        + 'Health:60.0f,Attributes:[{Name:"generic.maxHealth",Base:60.0d}],'
        + 'HandItems:[{id:"minecraft:iron_sword",Count:1b},{}],Tags:["bekci"]}');

    return c.getWorld().spawnEntity("minecraft:zombie", x, y, z, nbt);
}
```
