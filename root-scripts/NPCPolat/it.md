# NPCPolat.js — it() (satır 634)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Botu yatayda hafifçe iter
function it(bot, fx, fz)
{
    try
    {
        var m = bot.getMotion();

        bot.setMotion(m.x + fx, m.y, m.z + fz);
    }
    catch (err)
    {
        try { bot.getMinecraftEntity().func_70024_g(fx, 0, fz); } catch (err2) {} // addVelocity
    }
}
```
