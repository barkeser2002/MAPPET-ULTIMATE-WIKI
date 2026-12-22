# UIStackComponent — giriş

[← UIStackComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Eşya yuvası. Değeri eşyanın NBT bileşiğidir; `id.slot` anahtarında eşyanın alındığı envanter yuvası bulunur (-1: başka yerden).

Nasıl alınır: `ui.item()`

```javascript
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
```
