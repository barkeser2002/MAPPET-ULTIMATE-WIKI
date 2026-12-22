# NPCPolat.js — skinUygula() (satır 1981)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function skinUygula(npc, yol)
{
    SKIN_HATA = "";

    // 1) Asıl yol: NPC'nin morph'unu al, "Skin" alanını değiştirip geri ver
    //    (Mappet NPC görünümü Blockbuster morph'udur, skin de morph içindedir)
    try
    {
        var snbt = null;

        try
        {
            var m = npc.getMorph();

            if (m !== null && m !== undefined)
            {
                var nbt = m.toNBT();

                nbt.func_74778_a("Skin", yol); // NBTTagCompound.setString("Skin", yol)
                snbt = String(nbt.toString());
            }
        }
        catch (e0) { SKIN_HATA = String(e0); }

        // Morph okunamadıysa düz Blockbuster modeli (Steve) + skin ile yeni morph kur
        if (snbt === null) snbt = "{Name:\"blockbuster.steve\",Skin:\"" + yol + "\"}";

        npc.setMorph(mappet.createMorph(snbt));

        return true;
    }
    catch (e1) { SKIN_HATA = String(e1); }

    // 2) Eski yöntemler (bazı sürümlerde çalışır)
    try
    {
        var st = npc.getState();

        try { st.setTexture(yol); return true; } catch (e2) {}
        try { st.setSkin(yol); return true; } catch (e3) {}
    }
    catch (e4) {}

    try { npc.setTexture(yol); return true; } catch (e5) {}

    return false;
}
```
