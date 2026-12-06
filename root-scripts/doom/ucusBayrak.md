# doom.js — ucusBayrak() (satır 1686)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Vanilla "ucuyor" bayragi. Sunucuda alan adlari karistirilmis (SRG) oldugundan once onlar denenir.
function ucusBayrak(p, deger)
{
    try
    {
        var mp = p.getMinecraftPlayer();
        var oldu = false;

        try
        {
            mp.field_71075_bZ.field_75100_b = deger;    // capabilities.isFlying
            mp.func_71016_p();                          // sendPlayerAbilities()
            oldu = true;
        }
        catch (e1) { oldu = false; }

        if (!oldu)
        {
            mp.capabilities.isFlying = deger;
            mp.sendPlayerAbilities();
        }
    }
    catch (err) {}
}
```
