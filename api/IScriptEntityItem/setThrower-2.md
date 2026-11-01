# IScriptEntityItem.setThrower

[← IScriptEntityItem](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](setThrower.md) · [sonraki](setThrower-3.md)

setOffItem, setPosition, setRotations, setRotationsAI, setSpeed, setTarget, shootBBGunProjectile, swingArm,
swingArm, unlockPosition, unlockRotation

Method Detail
getAge

int getAge()

Get entity's age.

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond_hoe");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
 c.getSubject().send("Item's age: " + entityItem.getAge());
 }


Returns:
how many ticks entity exists

setAge

void setAge(int age)

Set entity's age.

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond_hoe");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
 entityItem.setAge(5000);
 c.getSubject().send("Item's age: " + entityItem.getAge());
 }


Parameters:
age - ticks

getPickupDelay

int getPickupDelay()



Get entity's pickup delay.

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond_hoe");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
 c.getSubject().send("You can pick up this item in " + entityItem.getPickupDelay() + " ticks.");
 }


Returns:
How many ticks remains until someone can pick up this item

setPickupDelay

void setPickupDelay(int delay)

Set entity's pickup delay.

 function main(c)
 {
 var item = mappet.createItem("minecraft:diamond_hoe");
 var pos = c.getSubject().getPosition();

 var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
 entityItem.setPickupDelay(100); // 5 seconds
