# zamantasi.js — hasteStep() (satır 822)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  HIZLANMA VE AGAMOTTO AURASI
// ---------------------------------------------------------------------
function hasteStep(me, st)
{
    if (gt % 10 === 0)
    {
        me.executeCommand("effect @s speed 2 3 true");
        me.executeCommand("effect @s haste 2 2 true");
        me.executeCommand("effect @s jump_boost 2 1 true");
    }

    if (gt % 2 === 0)
    {
        var p = me.getPosition();

        st.trail.push({ x: p.x, y: p.y, z: p.z });

        while (st.trail.length > 6) st.trail.shift();

        // ardıl görüntüler: eski konumlarda solan yeşil siluetler
        for (var i = 0; i < st.trail.length - 1; i++)
        {
            var t = st.trail[i];
            var fade = i / st.trail.length;

            pc(me, t.x, t.y + 0.4, t.z, fade > 0.6 ? C_LIME : C_DEEP);
            pc(me, t.x, t.y + 1.0, t.z, fade > 0.6 ? C_GREEN : C_DEEP);
            pc(me, t.x, t.y + 1.6, t.z, fade > 0.6 ? C_WHITE : C_DEEP);
        }
    }
}
```
