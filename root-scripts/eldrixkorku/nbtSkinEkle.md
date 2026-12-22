# eldrixkorku.js — nbtSkinEkle() (satır 865)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Blockbuster model morphlarına skin ekler (başka morphlara dokunmaz)
function nbtSkinEkle(nbt, skin)
{
    if (skin === "" || nbt.indexOf('Name:"blockbuster.') < 0 || nbt.indexOf("Skin:") >= 0) return nbt;

    var i = nbt.lastIndexOf("}");

    if (i < 0) return nbt;

    return nbt.substring(0, i) + ',Skin:"' + skin + '"' + nbt.substring(i);
}
```
