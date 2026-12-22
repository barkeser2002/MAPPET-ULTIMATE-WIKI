# zamankontrol.js — morphUygula() (satır 1042)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(e, ms)
{
    try
    {
        if (String(ms) === MORPH_YOK) e.setMorph(null);
        else e.setMorph(mappet.createMorph(String(ms)));
    }
    catch (err) {}
}
```
