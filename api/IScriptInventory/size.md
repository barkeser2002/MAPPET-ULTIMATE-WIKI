# IScriptInventory.size

[← IScriptInventory](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](size-2.md)

size()

int Return the maximum amount of item stacks in this inventory.

Method Detail
getMinecraftInventory

IInventory getMinecraftInventory()

Get Minecraft inventory instance. BEWARE: you need to know the MCP mappings in order to directly
call methods on this instance!

isEmpty

boolean isEmpty()

Check whether this inventory is empty.

size

int size()

Return the maximum amount of item stacks in this inventory.

 // Assuming that c.getSubject() is a player
 var inventory = c.getSubject().getInventory();
 var item = mappet.createItem("minecraft:stick");

 for (var i = 0; i < inventory.size(); i++)
 {
 // We do a little bit of trolling
 inventory.setStack(i, item);
 }


getStack

IScriptItemStack getStack(int index)

Get stack in slot at given index.

 // Assuming that c.getSubject() is a player
 var inventory = c.getSubject().getInventory();
 var first = inventory.getStack(0);

 if (first.isEmpty())
 {
 // Give a stick into first player's hotbar slot
 inventory.setStack(0, mappet.createItem("minecraft:stick"));
 }


Returns:
an item stack at given index

removeStack

IScriptItemStack removeStack(int index)

Remove a stack at given index

 // Assuming that c.getSubject() is a player



 var inventory = c.getSubject().getInventory();
 var first = inventory.removeStack(0);

 if (first.isEmpty())
 {
 c.getSubject().send("Oh... you had nothing...");
 }
 else
 {
 c.getSubject().send("Ha-ha, I stole your " + first.getItem().getId());
 }


Returns:
removed item stack

setStack

void setStack(int index,
 IScriptItemStack stack)

Replace given stack at index.

 // Assuming that c.getSubject() is a player
 var inventory = c.getSubject().getInventory();

