# ezo8.js — morphMetni() (satır 598)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphMetni(p) {
    var m = null;

    try {
        m = p.getMorph();
    } catch (e) {}

    if (!m) return null;

    var t = null;

    try {
        t = m.toNBT();
    } catch (e1) {}

    if (!t) {
        try {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound");
            var tag = new C();
            m.toNBT(tag);
            t = tag;
        } catch (e2) {}
    }

    if (!t) return null;

    var s = String(t);

    return s.charAt(0) === "{" ? s : null;
}
```
