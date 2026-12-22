# kaosparcalama.js — yatisPozu() (satır 811)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// Blockbuster: yatma pozu (olmazsa sessizce atlan\u0131r)
function yatisPozu(h)
{
    var m = null;

    try { m = h.getMorph(); } catch (err) { }

    var nbt = null;

    try
    {
        if (m !== null && m !== undefined) nbt = mappet.createCompound(String(m.toNBT()));
        else if (h.isPlayer()) nbt = mappet.createCompound('{Name:"blockbuster.fred",Skin:"' + h.getSkin() + '"}');
    }
    catch (e2) { nbt = null; }

    if (nbt === null) return;

    try
    {
        nbt.setString("Pose", "sleeping");
        h.setMorph(mappet.createMorph(String(nbt.stringify())));
    }
    catch (e3) { }
}
```
