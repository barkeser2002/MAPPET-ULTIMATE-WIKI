# doom.js — fnAdi() (satır 1635)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fnAdi(fn)
{
    var A = { main: "Mod (SHIFT: panel)", modAc: "Mod ac", modKapat: "Mod kapat", panel: "Panel", ucus: "Ucus", hiz: "Ucus hizi",
        botGeri: "Botlari geri cagir", firlat: "Firlat" };

    if (A[fn]) return A[fn];

    for (var i = 0; i < YET.length; i++)
    {
        if (YET[i].fn === fn) return YET[i].ad;
    }

    return fn;
}
```
