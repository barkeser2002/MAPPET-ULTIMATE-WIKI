# doom.js — modKapat() (satır 1327)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Modu yalnizca kapatir (zaten kapaliysa dokunmaz)
function modKapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c) || !modAcik(p)) return;

    try
    {
        var r = rtAl(p);

        if (donguCanli(r)) modDegistir(c, p);
        else durdur(c, p, r);
    }
    catch (err) { hataYaz("modKapat", err); }
}
```
