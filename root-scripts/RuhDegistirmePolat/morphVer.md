# RuhDegistirmePolat.js — morphVer() (satır 583)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphVer(p, nbt)
{
    try
    {
        if (nbt !== "") p.setMorph(mappet.createMorph(nbt));
        else p.setMorph(null);
    }
    catch (err)
    {
        mappet.getLogger().error("takas morphVer: " + err);
    }
}
```
