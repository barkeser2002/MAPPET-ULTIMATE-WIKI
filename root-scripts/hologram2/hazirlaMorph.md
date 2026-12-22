# hologram2.js — hazirlaMorph() (satır 111)

[← hologram2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun su anki morph'unu dondurur (degistiginde hologram etkilenmesin
// diye NBT'sini kopyalayip sabit bir morph olusturur). Ozel morph'u yoksa
// kendi skiniyle bir "blockbuster.player" morph'una duser.
function hazirlaMorph(oyuncu)
{
    var mevcutMorph = oyuncu.getMorph();

    if (mevcutMorph)
    {
        var nbtMetni = mappet.toNBT(mevcutMorph).stringify();

        return mappet.createMorph(nbtMetni);
    }

    return mappet.createMorph('{Skin:"' + oyuncu.getName() + '",Name:"blockbuster.player"}');
}
```
