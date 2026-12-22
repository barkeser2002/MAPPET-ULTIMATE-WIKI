# NPCPolat.js — botaMorphVer() (satır 2571)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function botaMorphVer(npc, snbt)
{
    try
    {
        var m = mappet.createMorph(snbt);

        if (m === null || m === undefined) { MORPH_HATA = "morph oluşturulamadı"; return false; }

        npc.setMorph(m);

        return true;
    }
    catch (err)
    {
        MORPH_HATA = String(err);

        return false;
    }
}
```
