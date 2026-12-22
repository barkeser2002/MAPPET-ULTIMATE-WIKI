# lokianimasyon.js — morphUygula() (satır 1019)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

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
        hataLog("morph uygulanamadi: " + err);

        return false;
    }
}
```
