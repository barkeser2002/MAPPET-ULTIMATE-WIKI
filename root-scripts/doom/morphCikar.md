# doom.js — morphCikar() (satır 1399)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mod kapaninca: oyuncu Doom morph'u giydirildiyse eski morph'una (yoksa kendi haline) doner
function morphCikar(p)
{
    try
    {
        var st = p.getStates();

        if (sayi(st.getNumber("doom_morph"), 0) !== 1) return;

        var eski = "";

        try { eski = String(st.getString("doom_eski_morph") || ""); } catch (e1) { eski = ""; }

        var m = null;

        if (eski) { try { m = mappet.createMorph(eski); } catch (e2) { m = null; } }

        p.setMorph(m);
        st.setNumber("doom_morph", 0);
        st.setString("doom_eski_morph", "");
    }
    catch (err) { hataYaz("morphCikar", err); }
}
```
