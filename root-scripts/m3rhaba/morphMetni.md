# m3rhaba.js — morphMetni() (satır 383)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphMetni(p) {
    var m = null;

    try {
        m = p.getMorph();
    } catch (e) {}

    if (m === null || m === undefined) return null;

    var t = null;

    try {
        t = m.toNBT();
    } catch (e1) {}

    if (t === null || t === undefined) {
        try {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound");
            var tag = new C();
            m.toNBT(tag);
            t = tag;
        } catch (e2) {}
    }

    if (t === null || t === undefined) return null;

    var s = String(t);

    return s.charAt(0) === "{" ? s : null;
}
```
