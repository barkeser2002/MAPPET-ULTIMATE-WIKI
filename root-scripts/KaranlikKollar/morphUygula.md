# KaranlikKollar.js — morphUygula() (satır 737)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(p, snbt)
{
    try
    {
        p.setMorph(mappet.createMorph(snbt));

        return true;
    }
    catch (err)
    {
        mappet.getLogger().error("kara_kollar morph uygulanamadi: " + err);
        p.send("§c[Kollar] Morph uygulanamadı (sunucu loguna bakın).");

        return false;
    }
}
```
