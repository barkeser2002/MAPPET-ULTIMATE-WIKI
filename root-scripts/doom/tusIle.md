# doom.js — tusIle() (satır 1803)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tusun yetenegini calistirir. Mod kapaliyken yalnizca modu acan tuslar calisir, digerleri sessizce gecer.
function tusIle(c, fn)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (fn !== "main" && fn !== "modAc" && fn !== "panel" && !modAcik(p)) return;

    var f = TUS_ISLEV[fn];

    if (f) f(c);
}
```
