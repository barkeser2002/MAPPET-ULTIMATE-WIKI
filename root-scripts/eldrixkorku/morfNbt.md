# eldrixkorku.js — morfNbt() (satır 895)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function morfNbt(c, h, ad, ozel, skinGirdi, picker)
{
    var nbt = null;
    var skin = skinCoz(c, h, skinGirdi);

    ozel = kirp(ozel);

    for (var i = 0; i < MORFLAR.length; i++)
    {
        if (MORFLAR[i][0] === ad) nbt = MORFLAR[i][1];
    }

    if (nbt === null) nbt = MORFLAR[0][1];

    // Kutuya doğrudan NBT yazıldıysa, listeden seçilene bakmadan onu kullan
    if (ozel.charAt(0) === "{") return nbtSkinEkle(ozel, skin);

    // Blockbuster morph secicisinden secilen morph (listeden once gelir)
    picker = kirp(picker);

    if (picker.charAt(0) === "{") return nbtSkinEkle(picker, skin);

    // Hedefin klonu: hedefin GERCEK morph'u
    if (nbt === "@hedef") return gercekMorph(h, skin);

    if (nbt === "@oyuncu")
    {
        var o = oyuncuBul(c, ozel);

        // Aranan oyuncu çevrimdışıysa hedefin skinini DEĞİL, varsayılan görünümü kullan
        return o !== null ? gercekMorph(o, skin) : klonNbt(skin);
    }

    if (nbt === "@ozel") return nbtSkinEkle(ozel !== "" ? ozel : MORFLAR[0][1], skin);

    return nbtSkinEkle(nbt, skin);
}
```
