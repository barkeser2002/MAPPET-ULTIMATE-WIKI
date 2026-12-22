# NPCPolat.js — oyuncuMorphSkini() (satır 2031)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun O AN üzerinde olan Blockbuster morph'unun içinden
// "Skin" alanını okur ve döndürür. Morph yoksa / Skin alanı yoksa null döner.
function oyuncuMorphSkini(player)
{
    try
    {
        var m = player.getMorph();

        if (m === null || m === undefined) return null;

        var nbt = m.toNBT();
        var skin = "";

        try { skin = String(nbt.func_74779_i("Skin")); } catch (e0) { return null; } // getString("Skin")

        if (skin === "null" || skin === "undefined") return null;
        if (skin.trim().length === 0) return null;

        return skin;
    }
    catch (err)
    {
        return null;
    }
}
```
