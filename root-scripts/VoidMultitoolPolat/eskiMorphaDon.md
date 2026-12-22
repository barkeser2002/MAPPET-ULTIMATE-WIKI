# VoidMultitoolPolat.js — eskiMorphaDon() (satır 188)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function eskiMorphaDon(player)
{
    try
    {
        var metin = String(player.getStates().getString("kum_eski_morph"));

        if (metin === MORPH_YOK || metin === "" || metin === "null") player.setMorph(null);
        else player.setMorph(mappet.createMorph(metin));
    }
    catch (err)
    {
        hataYaz("eskiMorphaDon", err);
    }
}
```
