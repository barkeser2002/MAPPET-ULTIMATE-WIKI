# doom.js — cekirdekEsya() (satır 2623)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function cekirdekEsya(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var r = rtAl(p);

    if (r.cekirdekSon && Date.now() - r.cekirdekSon < 250) return;

    r.cekirdekSon = Date.now();

    if (!yetkili(p))
    {
        p.send(CFG.onek + "\u00a7cBu gucu kullanma yetkin yok.");

        return;
    }

    try
    {
        if (shiftBasili(p)) panelAc(c, p);
        else modDegistir(c, p);
    }
    catch (err) { hataYaz("cekirdekEsya", err); }
}
```
