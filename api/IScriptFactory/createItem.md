# IScriptFactory.createItem

[← IScriptFactory](index.md) · [← Master](../../wiki.md)

createItem(INBTCompound compound)

IScriptItemStack Create an item stack out of string NBT.
default createItem(java.lang.String itemId)
IScriptItemStack Create an item stack with item ID.

---

createItem(java.lang.String itemId, int count)
default
IScriptItemStack Create an item stack with item ID, count var item = mappet.createItem("minecraft:diamond", 64); //

{id:"minecraft:diamond",Count:64b,Damage:0s} c.send(item.serialize());

---

createItem(java.lang.String itemId, int count, int meta)

IScriptItemStack Create an item stack with item ID, count and meta var damaged_hoe = mappet.createItem("minecraft:diamond_hoe", 64,
5); // {id:"minecraft:diamond_hoe",Count:64b,Damage:5s} c.send(damaged_hoe.serialize());

default createItemNBT(java.lang.String nbt)
IScriptItemStack Create an item stack out of string NBT.
