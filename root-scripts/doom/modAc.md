# doom.js — modAc() (satır 1313)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Modu yalnizca acar (zaten aciksa dokunmaz)
function modAc(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c) || !yetkili(p)) return;

    try
    {
        if (!(modAcik(p) && donguCanli(rtAl(p)))) modDegistir(c, p);
    }
    catch (err) { hataYaz("modAc", err); }
}
```
