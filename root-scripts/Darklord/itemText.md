# Darklord.js — itemText() (satır 3562)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function itemText(item)
{
    if (!item) return "";

    try
    {
        var nbt = mappet.toNBT(item);
        if (nbt) return nbtText(nbt);
    }
    catch (e1) {}

    try
    {
        if (item.getNBT)
        {
            var nbt2 = item.getNBT();
            if (nbt2) return nbtText(nbt2);
        }
    }
    catch (e2) {}

    try
    {
        if (item.serializeNBT)
        {
            var nbt3 = item.serializeNBT();
            if (nbt3) return nbtText(nbt3);
        }
    }
    catch (e3) {}

    try
    {
        var NBTTagCompound = Java.type("net.minecraft.nbt.NBTTagCompound");
        var tag = new NBTTagCompound();

        try
        {
            var written = item.writeToNBT(tag);
            if (written) return String(written);
        }
        catch (e4) {}

        try
        {
            var written2 = item.func_77955_b(tag);
            if (written2) return String(written2);
        }
        catch (e5) {}

        return String(tag);
    }
    catch (e6) {}

    try { return String(item); } catch (e7) {}
    return "";
}
```
