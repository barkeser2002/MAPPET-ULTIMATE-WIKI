# ladyitem.js — handler() (satır 60)

[← ladyitem.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](handler-2.md)

```javascript
        var target = c.getServer().getPlayer(hedefAdi);

        if (target)
        {
            var item = target.getInventory().getStack(slot);
            if (item && !item.isEmpty())
            {
                var kopyaItem = mappet.createItemNBT(item.serialize());
                target.getInventory().setStack(slot, mappet.createItem("minecraft:air"));
                source.giveItem(kopyaItem);
                states.setString("secili_slot", "-1");
                source.closeUI();
            }
        }
        return;
    }
}
```
