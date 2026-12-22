# spawnpelerin.js — kostum() (satır 301)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KOSTUM ACMA / FORM
// ---------------------------------------------------------------------
function kostum(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        if (kostumAcik(p.getStates())) kostumDagit(c, p);
        else kostumCagir(c, p);
    }
    catch (err) { hataGoster(c, "kostum", err); }
}
```
