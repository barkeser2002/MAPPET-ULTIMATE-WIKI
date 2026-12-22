# deneme3.js — copyEffects() (satır 100)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
// Aktif iksir efektlerini (Strength, Speed, ...) hedefin NBT'sinden okuyup uygular
function copyEffects(c, me, t)
{
    try
    {
        me.clearPotions();

        var data = t.getFullData();
        if (!data.has("ActiveEffects")) return true;

        var list = data.getList("ActiveEffects");

        for (var i = 0; i < list.size(); i++)
        {
            var fx = list.getCompound(i);
            var id = fx.getInt("Id");
            var amp = fx.getInt("Amplifier");
            var seconds = Math.max(1, Math.ceil(fx.getInt("Duration") / 20));
            var hide = fx.has("ShowParticles") && !fx.getBoolean("ShowParticles");

            c.executeCommand("/effect " + me.getName() + " " + id + " " + seconds + " " + amp + " " + hide);
        }
        return true;
    }
    catch (e) { return false; }
}
```
