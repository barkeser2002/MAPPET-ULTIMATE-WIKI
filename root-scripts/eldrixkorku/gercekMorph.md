# eldrixkorku.js — gercekMorph() (satır 877)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun GERCEK morph'unu NBT metni olarak alir (morph yoksa oyuncu goruntulu klon)
function gercekMorph(o, skin)
{
    try
    {
        var m = o.getMorph();

        if (m)
        {
            var sm = String(mappet.toNBT(m).stringify());

            if (sm.length > 2 && sm.charAt(0) === "{") return nbtSkinEkle(sm, skin);
        }
    }
    catch (err) {}

    return klonNbt(skin !== "" ? skin : oyuncuSkin(o));
}
```
