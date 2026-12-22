# NPCPolat.js — botaKitVer() (satır 2136)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek bir bota kayıtlı tüm eşya ve zırhları verir. Verilen parça sayısını döndürür.
function botaKitVer(npc, kit)
{
    var sayi = 0;

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        var id = SLOTLAR[i].id;

        if (kit[id].length === 0) continue;

        var item = esyaOlustur(kit[id]);

        if (item === null) continue;

        try
        {
            slotVer(npc, id, item);
            sayi++;
        }
        catch (err) {}
    }

    return sayi;
}
```
