# IScriptEntityItem.setThrower

[← IScriptEntityItem](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](setThrower-4.md)

 var entities = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 3);

 for (var i in entities)
 {
 var entity = entities[i];

 if (entity.isItem())
 {
 entity.setItem(mappet.createItem("minecraft:golden_nugget"))
 }
 }
 }


setInfinitePickupDelay

void setInfinitePickupDelay()

Makes item unaffordable.

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);

 entityItem.setNoDespawn();
 entityItem.setInfinitePickupDelay();
 }


setDefaultPickupDelay

void setDefaultPickupDelay()

Set's default pick up delay (10, actually).

setNoDespawn

void setNoDespawn()

Entity will not despawn.

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);

 entityItem.setNoDespawn();
 entityItem.setInfinitePickupDelay();
 }





canPickup

boolean canPickup()

Returns whether it's possible to pick up this item, or not.

 // Item magnet :D
 function main(c)
 {
 var player = c.getSubject();
 var pos = player.getPosition();
 var entities = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 10);

 for (var i in entities)
 {
 var entity = entities[i];

 if (entity.isItem() && entity.canPickup())
 {
 player.giveItem(entity.getItem());
 entity.remove(); // despawn
 }
 }
 }
