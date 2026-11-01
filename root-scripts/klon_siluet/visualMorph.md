# klon_siluet.js — visualMorph() (satır 735)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function visualMorph(p)
{
    try
    {
        var m = p.getMorph();
        if (m) return copyMorph(m);
    }
    catch (e1) {}

    try { return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + p.getSkin() + '",Settings:{Hands:1b}}'); }
    catch (e2) {}

    try { return mappet.createMorph('{Name:"blockbuster.fred",Settings:{Hands:1b}}'); }
    catch (e3) {}

    return null;
}
```
