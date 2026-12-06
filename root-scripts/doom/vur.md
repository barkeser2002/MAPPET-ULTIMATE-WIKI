# doom.js — vur() (satır 1312)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// hizli = true: seri vuruslar icin hedefin hasar bagisikligi (hurtResistantTime) once sifirlanir
function vur(p, r, e, miktar, hizli)
{
    try
    {
        if (hizli && CFG.seriVurus)
        {
            try { e.getMinecraftEntity().field_70172_ad = 0; } catch (e1) {}
        }

        e.damageAs(p, miktar);
        r.sonHedef = e;
    }
    catch (err) {}
}
```
