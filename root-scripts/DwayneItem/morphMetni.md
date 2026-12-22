# DwayneItem.js — morphMetni() (satır 98)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun morph'unu SNBT metni olarak döndürür (morph yoksa "")
function morphMetni(oyuncu)
{
    try
    {
        var m = oyuncu.getMorph();

        if (m) return String(mappet.toNBT(m).stringify());
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc morph okunamadi: " + err);
    }

    return "";
}
```
