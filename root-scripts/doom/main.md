# doom.js — main() (satır 1001)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mod ac / kapa. SHIFT basiliyken cagrilirsa ayar panelini acar.
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c)) return;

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
    catch (err)
    {
        hataYaz("main", err);
    }
}
```
