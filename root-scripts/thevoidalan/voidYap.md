# thevoidalan.js — voidYap() (satır 93)

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

```javascript
function voidYap(c, o)
{
    // Eski morph'u sakla (varsa), sonra geri yüklemek için
    try
    {
        var eski = o.getMorph();

        o.getStates().setString("ri_eski", eski ? eski.toNBT().toString() : "");
    }
    catch (err) {}

    o.setMorph(mappet.createMorph(VOID_NBT));

    if (KARANLIK) karanlikVer(c, o);

    duyur(c, o);
}
```
