# RadrasyonPatlamasiPolat.js — parcacikTuru() (satır 565)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function parcacikTuru()
{
    var isimler = ["happyVillager", "villagerHappy", "VILLAGER_HAPPY"];

    for (var i = 0; i < isimler.length; i++)
    {
        try
        {
            var p = mappet.getParticleType(isimler[i]);

            if (p !== null && p !== undefined) return p;
        }
        catch (e) {}
    }

    return null;
}
```
