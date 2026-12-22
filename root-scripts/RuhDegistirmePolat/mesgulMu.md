# RuhDegistirmePolat.js — mesgulMu() (satır 174)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesgulMu(c, uuid)
{
    return Number(c.getServer().getStates().getNumber("tk_mesgul_" + uuid)) > simdi();
}
```
