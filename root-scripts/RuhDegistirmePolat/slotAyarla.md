# RuhDegistirmePolat.js — slotAyarla() (satır 618)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zırh / off-hand slotunu güvenle ayarlar (boşsa ve bos=true ise boşaltır)
function slotAyarla(p, metod, stack, bos)
{
    try
    {
        if (stack !== null) p[metod](stack);
        else if (bos) p[metod](mappet.createItem("minecraft:air"));
    }
    catch (err)
    {
        mappet.getLogger().error("takas slotAyarla (" + metod + "): " + err);
    }
}
```
