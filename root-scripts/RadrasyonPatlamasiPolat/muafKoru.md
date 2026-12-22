# RadrasyonPatlamasiPolat.js — muafKoru() (satır 125)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// MUAF oyunculara Direnç V (neredeyse her hasar türünü sıfırlar: düşme, boğulma, patlama...)
// ve düşme mesafesi sıfırlama. Her döngüde yenilenir; script bitince kendiliğinden söner.
function muafKoru(c)
{
    var direnc = null;

    try { direnc = mappet.getPotion("resistance"); } catch (e0) {}

    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            if (!muafMi(o.getName())) continue;

            if (direnc !== null) o.applyPotion(direnc, KORUMA_SURE_TICK, 4, true);

            try { o.getMinecraftEntity().field_70143_c = 0; } catch (e1) {}   // fallDistance = 0
        }
        catch (e2) {}
    }
}
```
