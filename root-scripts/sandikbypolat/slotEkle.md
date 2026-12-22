# sandikbypolat.js — slotEkle() (satır 218)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function slotEkle(nbt, slot)
{
    // "{id:...}"  →  "{Slot:5b,id:...}"
    return "{Slot:" + slot + "b," + nbt.substring(1);
}
```
