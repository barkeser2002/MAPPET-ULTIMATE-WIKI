# IstanbulBeyefendisi.js — morphMetni() (satır 940)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  MORPH OKUMA / UYGULAMA
// ---------------------------------------------------
function morphMetni(p)
{
    var m = null;

    try { m = p.getMorph(); }
    catch (err) { m = null; }

    if (m === null || m === undefined) return null;

    var t = null;

    try { t = m.toNBT(); }
    catch (e1) { t = null; }

    if (t === null || t === undefined)
    {
        try
        {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound");
            var tag = new C();

            m.toNBT(tag);
            t = tag;
        }
        catch (e2)
        {
            t = null;
        }
    }

    if (t === null || t === undefined) return null;

    var s = String(t);

    return (s.charAt(0) === "{") ? s : null;
}
```
