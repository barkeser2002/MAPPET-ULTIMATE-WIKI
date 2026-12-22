# ezo6.js — morphMetni() (satır 426)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphMetni(ent) {
    var m = null;
    try { m = ent.getMorph(); } catch (e) {}
    if (!m) return null;
    var t = null;
    try { t = m.toNBT(); } catch (e1) {}
    if (!t) {
        try {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound"), tag = new C();
            m.toNBT(tag); t = tag;
        } catch (e2) {}
    }
    if (!t) return null;
    var s = String(t);
    return s.charAt(0) === "{" ? s : null;
}
```
