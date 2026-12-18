# doom.js — morphGiy() (satır 1367)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mod acilinca: oyuncunun o anki morph'unu kaydeder ve Doom'a burundurur (Doombot'lar da bu gorunumu kopyalar)
function morphGiy(p)
{
    if (!CFG.morphGiy || !DOOM_MORPH) return;

    try
    {
        var st = p.getStates();

        // Zaten Doom'daysa (ornegin yeniden giris) eski morph'un uzerine yazma
        if (sayi(st.getNumber("doom_morph"), 0) !== 1)
        {
            var eski = "";

            try
            {
                var m = p.getMorph();

                if (m) eski = String(m.toNBT());
            }
            catch (e1) { eski = ""; }

            st.setString("doom_eski_morph", eski);
        }

        var dm = mappet.createMorph(DOOM_MORPH);

        if (dm && p.setMorph(dm)) st.setNumber("doom_morph", 1);
    }
    catch (err) { hataYaz("morphGiy", err); }
}
```
