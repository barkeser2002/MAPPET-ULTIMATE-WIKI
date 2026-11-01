# IScriptInventory.removeStack

[← IScriptInventory](index.md) · [← Master](../../wiki.md)

removeStack(int index)
Remove a stack at given index // Assuming that c.getSubject() is a player var inventory =

IScriptItemStack c.getSubject().getInventory(); var first = inventory.removeStack(0); if (first.isEmpty()) {
c.getSubject().send("Oh... you had nothing..."); } else { c.getSubject().send("Ha-ha, I stole
your " + first.getItem().getId()); }
