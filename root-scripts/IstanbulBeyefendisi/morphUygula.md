# IstanbulBeyefendisi.js — morphUygula() (satır 977)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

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
