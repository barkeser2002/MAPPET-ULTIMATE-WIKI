# HologramByPolat.js — hazirlaMorph() (satır 183)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun şu anki morph'unu sabit bir kopya olarak döndürür (değişince hologram etkilenmesin).
// Özel morph'u yoksa ya da "kendi skinim" seçiliyse hesap skiniyle "blockbuster.player" morph'una düşer.
function hazirlaMorph(oyuncu, kendiSkin)
{
    var mevcutMorph = kendiSkin ? null : oyuncu.getMorph();

    if (mevcutMorph)
    {
        var nbtMetni = mappet.toNBT(mevcutMorph).stringify();

        return mappet.createMorph(nbtMetni);
    }

    return mappet.createMorph('{Skin:"' + oyuncu.getName() + '",Name:"blockbuster.player"}');
}
```
