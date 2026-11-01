# UIStackComponent — giriş

[← UIStackComponent](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_giris-2.md)

mchorse.mappet.api.ui.components

Class UIStackComponent
java.lang.Object

mchorse.mappet.api.ui.components.UIComponent
mchorse.mappet.api.ui.components.UIStackComponent

public class UIStackComponent
extends UIComponent

Item stack (slot) UI component.

This component allows users to input an item stack. The value that gets written to UI context's data (if ID is
present) is an NBT compound tag.

This component can be created using IMappetUIBuilder.item() method.

 function main(c)
 {
 var ui = mappet.createUI(c, "handler").background();
 var stack = ui.item().id("stack").tooltip("To dupe an item, please pick that item.");

 stack.rxy(0.5, 0.5).wh(24, 24).anchor(0.5);
 c.getSubject().openUI(ui);
 }

 function handler(c)
 {
 var uiContext = c.getSubject().getUIContext();
 var data = uiContext.getData();

 if (uiContext.getLast() === "stack")
 {
 var item = mappet.createItem(data.getCompound("stack"));
 var pos = c.getSubject().getPosition();

 c.getWorld().dropItemStack(item, pos.x, pos.y + 2, pos.z);

 // Item stack UI component also includes the slot from which
 // item was picked from player's inventory. -1 means it was
 // picked from elsewhere (from search or pasted into the
 // field)
 var slot = data.getInt("stack.slot");

 if (slot >= 0)
 {



 // When slot isn't -1, you can access it from player's inventory
 var corresponding = c.getSubject().getInventory().getStack(slot);

 c.send("Item " + corresponding.getMinecraftItemStack() + " was taken from slot " + slot);
 }
 }
 }


Field Summary
Fields

Modifier and Type Field and Description
ItemStack stack

Fields inherited from class mchorse.mappet.api.ui.components.UIComponent
