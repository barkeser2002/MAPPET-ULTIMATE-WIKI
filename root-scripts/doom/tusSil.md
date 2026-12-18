# doom.js — tusSil() (satır 2971)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Doom'un kurdugu butun tuslari sunucu ayarlarindan siler:  /mp script exec ~ doom tusSil
function tusSil(c)
{
    var s = c.getServer();
    var id = scriptKimlik(c);
    var n = 0;

    try
    {
        var d = tusOku(s, id);
        var kod;

        for (var fn in d.bizim)
        {
            if (d.bizim.hasOwnProperty(fn) && s.removeHotkey(d.bizim[fn])) n++;
        }

        for (kod in d.eski)
        {
            if (d.eski.hasOwnProperty(kod) && s.removeHotkey(Number(kod))) n++;
        }
    }
    catch (err) { hataYaz("tusSil", err); }

    var m = n + " Doom tusu kaldirildi.";

    try { c.getSubject().send(CFG.onek + m); } catch (e2) { print("[DOOM] " + m); }
}
```
