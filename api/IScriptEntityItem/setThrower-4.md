# IScriptEntityItem.setThrower

[← IScriptEntityItem](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](setThrower-3.md) · [sonraki](setThrower-5.md)

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond_hoe");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
 entityItem.setOwner(c.getSubject().getName());
 }


getThrower

java.lang.String getThrower()

Get entity's thrower nickname (Who throw this item). Returns empty string if it spawns through code.

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond_hoe");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
 c.getSubject().send(entityItem.getThrower());
 }


Returns:
Nickname of player who throw this item.

setThrower

void setThrower(java.lang.String thrower)

Set entity's thrower nickname (Who throw this item).

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond_hoe");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
 entityItem.setThrower(c.getSubject().getName());
 }


getItem

IScriptItemStack getItem()

Get itemStack from this entity.

 function main(c)
 {
 var pos = c.getSubject().getPosition();



 var entities = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 3);

 for (var i in entities)
 {
 var entity = entities[i];

 if (entity.isItem())
 {
 c.player.send(entity.getItem().getItem().getId());
 }
 }
 }


setItem

void setItem(IScriptItemStack itemStack)

Get itemStack from this entity.

 // Midas :D
 // Turns any item in radius of 3 blocks into golden nuggets.
 function main(c)
 {
 var pos = c.getSubject().getPosition();
